export type StandardSdkMeta = Record<string, unknown> | null;

export interface StandardSdkErrorDetails {
  code?: string | number;
  type?: string;
  details?: unknown;
  [key: string]: unknown;
}

export type StandardSdkError = StandardSdkErrorDetails | null;

export interface StandardSdkResponse<
  TData = unknown,
  TMeta extends Record<string, unknown> | null = StandardSdkMeta,
> {
  success: boolean;
  status: number;
  message: string;
  data: TData | null;
  meta: TMeta;
  error: StandardSdkError;
}

const DEFAULT_MESSAGES: Record<number, string> = {
  200: "Success",
  201: "Created",
  202: "Accepted",
  204: "No Content",
  400: "Invalid Request.",
  401: "Unauthorized",
  403: "You are not authorize to perform this action.",
  404: "Not Found",
  405: "Method not allowed.",
  409: "Conflict",
  415: "Unsupported Media Type.",
  422: "Request Validation Failed.",
  429: "Too Many Requests",
  500: "Internal Server Error",
  502: "Bad Gateway",
  503: "Service Unavailable",
};

const ERROR_STATUS_FLAGS: Record<string, boolean> = {
  error: true,
  fail: true,
  failed: true,
  failure: true,
};

const META_FIELDS = ["totalItems", "totalPages", "page", "limit", "deletedCount"];

const ENVELOPE_STRIP_KEYS: Record<string, boolean> = {
  status: true,
  statusCode: true,
  code: true,
  errStatus: true,
  success: true,
  message: true,
  msg: true,
  error: true,
  errors: true,
  meta: true,
  totalItems: true,
  totalPages: true,
  page: true,
  limit: true,
  deletedCount: true,
};

const ERROR_STRIP_KEYS: Record<string, boolean> = {
  status: true,
  statusCode: true,
  code: true,
  errStatus: true,
  success: true,
  message: true,
  msg: true,
  error: true,
  errors: true,
  details: true,
  data: true,
  meta: true,
  type: true,
  stack: true,
};

const isPlainObject = (value: unknown): value is Record<string, unknown> => {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }
  if (value instanceof Date || value instanceof RegExp) {
    return false;
  }
  const proto = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
};

const isRawEntityDocument = (value: unknown): boolean => {
  return isPlainObject(value) && ("_id" in value || "uuid" in value);
};

const nonEmptyString = (value: unknown): string | undefined => {
  return typeof value === "string" && value.trim().length > 0 ? value.trim() : undefined;
};

const isNonEmptyValue = (value: unknown): boolean => {
  if (value === undefined || value === null) return false;
  if (typeof value === "string") return value.trim().length > 0;
  if (Array.isArray(value)) return value.length > 0;
  if (isPlainObject(value)) return Object.keys(value).length > 0;
  return true;
};

const getDefaultMessage = (statusCode: number): string => {
  if (statusCode in DEFAULT_MESSAGES) {
    return DEFAULT_MESSAGES[statusCode];
  }
  return statusCode >= 400 ? "Request Failed" : "Success";
};

const pickHttpStatus = (...candidates: unknown[]): number | undefined => {
  for (let i = 0; i < candidates.length; i += 1) {
    const val = candidates[i];
    if (typeof val === "number" && val >= 100 && val < 600 && Math.floor(val) === val) {
      return val;
    }
  }
  return undefined;
};

const normalizeTextErrorMessage = (msg: string): string => {
  if (msg === "This url does not exist. Please publish again.") {
    return "Please check your project name or publish again.";
  }
  return msg;
};

export const isStandardSdkResponse = (
  value: unknown,
): value is StandardSdkResponse => {
  if (!isPlainObject(value) || isRawEntityDocument(value)) {
    return false;
  }
  const keys = Object.keys(value);
  if (keys.length !== 6) {
    return false;
  }
  if (
    !("success" in value) ||
    !("status" in value) ||
    !("message" in value) ||
    !("data" in value) ||
    !("meta" in value) ||
    !("error" in value)
  ) {
    return false;
  }
  const validSuccess = typeof value.success === "boolean";
  const validStatus =
    typeof value.status === "number" &&
    value.status >= 100 &&
    value.status < 600 &&
    Math.floor(value.status) === value.status;
  const validMessage = typeof value.message === "string";
  const validMeta = value.meta === null || isPlainObject(value.meta);
  const validError = value.error === null || isPlainObject(value.error);
  return validSuccess && validStatus && validMessage && validMeta && validError;
};

export const readResponseBody = async (response: any): Promise<unknown> => {
  if (response && typeof response.text === "function") {
    const rawText = await response.text();
    if (!rawText) return null;
    try {
      return JSON.parse(rawText);
    } catch {
      return rawText;
    }
  }
  if (response && typeof response.json === "function") {
    try {
      return await response.json();
    } catch {
      return null;
    }
  }
  return null;
};

export const normalizeSdkResponse = <TData = unknown>(
  payload: unknown,
  httpStatus = 200,
): StandardSdkResponse<TData> => {
  let effectiveStatus =
    typeof httpStatus === "number" && httpStatus >= 100 && httpStatus < 600 ? httpStatus : 200;

  if (isStandardSdkResponse(payload)) {
    if (effectiveStatus >= 400 && !payload.success && !payload.error) {
      return {
        success: false,
        status: payload.status || effectiveStatus,
        message: payload.message || getDefaultMessage(effectiveStatus),
        data: null,
        meta: null,
        error: { code: effectiveStatus },
      };
    }
    return payload as StandardSdkResponse<TData>;
  }

  let hasFailureFlag = false;
  if (isPlainObject(payload) && !isRawEntityDocument(payload)) {
    const payloadCode = pickHttpStatus(
      payload.statusCode,
      payload.errStatus,
      payload.code,
      payload.status,
    );
    hasFailureFlag =
      payload.success === false ||
      (typeof payload.status === "string" &&
        Boolean(ERROR_STATUS_FLAGS[payload.status.trim().toLowerCase()]));

    if (effectiveStatus < 400 && payloadCode !== undefined && payloadCode >= 400) {
      effectiveStatus = payloadCode;
    } else if (effectiveStatus < 400 && hasFailureFlag) {
      effectiveStatus = 400;
    }
  }

  const isError = effectiveStatus >= 400 || hasFailureFlag;

  if (isError) {
    if (!isPlainObject(payload)) {
      const msg =
        typeof payload === "string" && payload.trim()
          ? normalizeTextErrorMessage(payload.trim())
          : getDefaultMessage(effectiveStatus);
      return {
        success: false,
        status: effectiveStatus,
        message: msg,
        data: null,
        meta: null,
        error: {
          code: effectiveStatus,
          ...(payload !== null &&
          payload !== undefined &&
          typeof payload !== "string"
            ? { details: payload }
            : {}),
        },
      };
    }

    const nestedErr = isPlainObject(payload.error) ? payload.error : undefined;
    const rawMsg =
      nonEmptyString(payload.message) ||
      nonEmptyString(payload.msg) ||
      nonEmptyString(payload.error) ||
      (nestedErr ? nonEmptyString(nestedErr.message) : undefined) ||
      nonEmptyString(payload.data) ||
      getDefaultMessage(effectiveStatus);
    const message = normalizeTextErrorMessage(rawMsg);

    const errorDetails: StandardSdkErrorDetails = {};
    if (nonEmptyString(payload.type)) {
      errorDetails.type = String(payload.type);
    }
    const resolvedCode =
      payload.code !== undefined && payload.code !== ""
        ? payload.code
        : payload.statusCode !== undefined
          ? payload.statusCode
          : payload.errStatus !== undefined
            ? payload.errStatus
            : nestedErr && nestedErr.code !== undefined
              ? nestedErr.code
              : effectiveStatus;
    errorDetails.code = resolvedCode as string | number;

    if (nestedErr) {
      const nestedKeys = Object.keys(nestedErr);
      for (let i = 0; i < nestedKeys.length; i += 1) {
        const k = nestedKeys[i];
        if (k === "message" && nestedErr[k] === message) continue;
        if (isNonEmptyValue(nestedErr[k])) {
          errorDetails[k] = nestedErr[k];
        }
      }
    }

    if (payload.details !== undefined) {
      errorDetails.details = payload.details;
    } else if (Array.isArray(payload.errors) && payload.errors.length > 0) {
      errorDetails.details = payload.errors;
    } else if (
      isNonEmptyValue(payload.data) &&
      typeof payload.data !== "string"
    ) {
      errorDetails.details = payload.data;
    } else if (
      typeof payload.data === "string" &&
      payload.data.trim() &&
      payload.data.trim() !== message
    ) {
      errorDetails.details = payload.data.trim();
    }

    const payloadKeys = Object.keys(payload);
    for (let i = 0; i < payloadKeys.length; i += 1) {
      const k = payloadKeys[i];
      if (!ERROR_STRIP_KEYS[k] && isNonEmptyValue(payload[k]) && !(k in errorDetails)) {
        errorDetails[k] = payload[k];
      }
    }

    return {
      success: false,
      status: effectiveStatus,
      message,
      data: null,
      meta: null,
      error: errorDetails,
    };
  }

  if (payload === undefined || payload === null) {
    return {
      success: true,
      status: effectiveStatus,
      message: "Success",
      data: null,
      meta: null,
      error: null,
    };
  }

  if (
    Array.isArray(payload) ||
    typeof payload !== "object" ||
    isRawEntityDocument(payload)
  ) {
    return {
      success: true,
      status: effectiveStatus,
      message: "Success",
      data: payload as TData,
      meta: null,
      error: null,
    };
  }

  const obj = payload as Record<string, unknown>;
  const message =
    nonEmptyString(obj.message) || nonEmptyString(obj.msg) || "Success";

  const metaObj: Record<string, unknown> = {};
  if (isPlainObject(obj.meta)) {
    const metaKeys = Object.keys(obj.meta);
    for (let i = 0; i < metaKeys.length; i += 1) {
      const mk = metaKeys[i];
      metaObj[mk] = obj.meta[mk];
    }
  }
  for (let i = 0; i < META_FIELDS.length; i += 1) {
    const mf = META_FIELDS[i];
    if (obj[mf] !== undefined) {
      metaObj[mf] = obj[mf];
    }
  }
  if (obj.errors !== undefined) {
    metaObj.errors = obj.errors;
  }
  if (Array.isArray(obj.error)) {
    metaObj.errors = obj.error;
  }
  let countMovedToMeta = false;
  if ("count" in obj && (Array.isArray(obj.data) || Array.isArray(obj.result))) {
    metaObj.count = obj.count;
    countMovedToMeta = true;
  }

  let data: unknown = null;
  if ("data" in obj && obj.data !== undefined) {
    data = obj.data;
  } else if ("result" in obj && obj.result !== undefined) {
    data = obj.result;
  } else {
    const remaining: Record<string, unknown> = {};
    const objKeys = Object.keys(obj);
    for (let i = 0; i < objKeys.length; i += 1) {
      const k = objKeys[i];
      if (!ENVELOPE_STRIP_KEYS[k] && !(countMovedToMeta && k === "count") && obj[k] !== undefined) {
        remaining[k] = obj[k];
      }
    }
    data = Object.keys(remaining).length > 0 ? remaining : null;
  }

  return {
    success: true,
    status: effectiveStatus,
    message,
    data: data as TData,
    meta: Object.keys(metaObj).length > 0 ? metaObj : null,
    error: null,
  };
};

export const createErrorResponse = async (
  response: any,
): Promise<StandardSdkResponse<null>> => {
  const status = typeof response?.status === "number" ? response.status : 500;
  const responseData = await readResponseBody(response);
  return normalizeSdkResponse<null>(responseData, status);
};

export const createNetworkErrorResponse = (
  error: any,
): StandardSdkResponse<null> => {
  const rawMessage =
    typeof error?.message === "string" && error.message.trim()
      ? error.message.trim()
      : "Network Error";
  const message = rawMessage.replace("fetch failed", "Network Error");
  return {
    success: false,
    status: 500,
    message,
    data: null,
    meta: null,
    error: { code: 500 },
  };
};

export const processFilterResponse = (response: any) =>
  normalizeSdkResponse(response, 200);

export const processCreateItemResponse = (response: any) =>
  normalizeSdkResponse(response, 201);

export const processCreateErrorResponse = async (error: any) =>
  createErrorResponse(error);

export const processResponse = (result: any) =>
  normalizeSdkResponse(result, 200);
