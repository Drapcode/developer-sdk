"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.processResponse = exports.processCreateErrorResponse = exports.processCreateItemResponse = exports.processFilterResponse = exports.createNetworkErrorResponse = exports.createErrorResponse = exports.normalizeSdkResponse = exports.readResponseBody = exports.isStandardSdkResponse = void 0;
var DEFAULT_MESSAGES = {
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
var ERROR_STATUS_FLAGS = {
    error: true,
    fail: true,
    failed: true,
    failure: true,
};
var META_FIELDS = ["totalItems", "totalPages", "page", "limit", "deletedCount"];
var ENVELOPE_STRIP_KEYS = {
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
var ERROR_STRIP_KEYS = {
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
var isPlainObject = function (value) {
    if (typeof value !== "object" || value === null || Array.isArray(value)) {
        return false;
    }
    if (value instanceof Date || value instanceof RegExp) {
        return false;
    }
    var proto = Object.getPrototypeOf(value);
    return proto === Object.prototype || proto === null;
};
var isRawEntityDocument = function (value) {
    return isPlainObject(value) && ("_id" in value || "uuid" in value);
};
var nonEmptyString = function (value) {
    return typeof value === "string" && value.trim().length > 0 ? value.trim() : undefined;
};
var isNonEmptyValue = function (value) {
    if (value === undefined || value === null)
        return false;
    if (typeof value === "string")
        return value.trim().length > 0;
    if (Array.isArray(value))
        return value.length > 0;
    if (isPlainObject(value))
        return Object.keys(value).length > 0;
    return true;
};
var getDefaultMessage = function (statusCode) {
    if (statusCode in DEFAULT_MESSAGES) {
        return DEFAULT_MESSAGES[statusCode];
    }
    return statusCode >= 400 ? "Request Failed" : "Success";
};
var pickHttpStatus = function () {
    var candidates = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        candidates[_i] = arguments[_i];
    }
    for (var i = 0; i < candidates.length; i += 1) {
        var val = candidates[i];
        if (typeof val === "number" && val >= 100 && val < 600 && Math.floor(val) === val) {
            return val;
        }
    }
    return undefined;
};
var normalizeTextErrorMessage = function (msg) {
    if (msg === "This url does not exist. Please publish again.") {
        return "Please check your project name or publish again.";
    }
    return msg;
};
var isStandardSdkResponse = function (value) {
    if (!isPlainObject(value) || isRawEntityDocument(value)) {
        return false;
    }
    var keys = Object.keys(value);
    if (keys.length !== 6) {
        return false;
    }
    if (!("success" in value) ||
        !("status" in value) ||
        !("message" in value) ||
        !("data" in value) ||
        !("meta" in value) ||
        !("error" in value)) {
        return false;
    }
    var validSuccess = typeof value.success === "boolean";
    var validStatus = typeof value.status === "number" &&
        value.status >= 100 &&
        value.status < 600 &&
        Math.floor(value.status) === value.status;
    var validMessage = typeof value.message === "string";
    var validMeta = value.meta === null || isPlainObject(value.meta);
    var validError = value.error === null || isPlainObject(value.error);
    return validSuccess && validStatus && validMessage && validMeta && validError;
};
exports.isStandardSdkResponse = isStandardSdkResponse;
var readResponseBody = function (response) { return __awaiter(void 0, void 0, void 0, function () {
    var rawText, _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                if (!(response && typeof response.text === "function")) return [3 /*break*/, 2];
                return [4 /*yield*/, response.text()];
            case 1:
                rawText = _b.sent();
                if (!rawText)
                    return [2 /*return*/, null];
                try {
                    return [2 /*return*/, JSON.parse(rawText)];
                }
                catch (_c) {
                    return [2 /*return*/, rawText];
                }
                _b.label = 2;
            case 2:
                if (!(response && typeof response.json === "function")) return [3 /*break*/, 6];
                _b.label = 3;
            case 3:
                _b.trys.push([3, 5, , 6]);
                return [4 /*yield*/, response.json()];
            case 4: return [2 /*return*/, _b.sent()];
            case 5:
                _a = _b.sent();
                return [2 /*return*/, null];
            case 6: return [2 /*return*/, null];
        }
    });
}); };
exports.readResponseBody = readResponseBody;
var normalizeSdkResponse = function (payload, httpStatus) {
    if (httpStatus === void 0) { httpStatus = 200; }
    var effectiveStatus = typeof httpStatus === "number" && httpStatus >= 100 && httpStatus < 600 ? httpStatus : 200;
    if ((0, exports.isStandardSdkResponse)(payload)) {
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
        return payload;
    }
    var hasFailureFlag = false;
    if (isPlainObject(payload) && !isRawEntityDocument(payload)) {
        var payloadCode = pickHttpStatus(payload.statusCode, payload.errStatus, payload.code, payload.status);
        hasFailureFlag =
            payload.success === false ||
                (typeof payload.status === "string" &&
                    Boolean(ERROR_STATUS_FLAGS[payload.status.trim().toLowerCase()]));
        if (effectiveStatus < 400 && payloadCode !== undefined && payloadCode >= 400) {
            effectiveStatus = payloadCode;
        }
        else if (effectiveStatus < 400 && hasFailureFlag) {
            effectiveStatus = 400;
        }
    }
    var isError = effectiveStatus >= 400 || hasFailureFlag;
    if (isError) {
        if (!isPlainObject(payload)) {
            var msg = typeof payload === "string" && payload.trim()
                ? normalizeTextErrorMessage(payload.trim())
                : getDefaultMessage(effectiveStatus);
            return {
                success: false,
                status: effectiveStatus,
                message: msg,
                data: null,
                meta: null,
                error: __assign({ code: effectiveStatus }, (payload !== null &&
                    payload !== undefined &&
                    typeof payload !== "string"
                    ? { details: payload }
                    : {})),
            };
        }
        var nestedErr = isPlainObject(payload.error) ? payload.error : undefined;
        var rawMsg = nonEmptyString(payload.message) ||
            nonEmptyString(payload.msg) ||
            nonEmptyString(payload.error) ||
            (nestedErr ? nonEmptyString(nestedErr.message) : undefined) ||
            nonEmptyString(payload.data) ||
            getDefaultMessage(effectiveStatus);
        var message_1 = normalizeTextErrorMessage(rawMsg);
        var errorDetails = {};
        if (nonEmptyString(payload.type)) {
            errorDetails.type = String(payload.type);
        }
        var resolvedCode = payload.code !== undefined && payload.code !== ""
            ? payload.code
            : payload.statusCode !== undefined
                ? payload.statusCode
                : payload.errStatus !== undefined
                    ? payload.errStatus
                    : nestedErr && nestedErr.code !== undefined
                        ? nestedErr.code
                        : effectiveStatus;
        errorDetails.code = resolvedCode;
        if (nestedErr) {
            var nestedKeys = Object.keys(nestedErr);
            for (var i = 0; i < nestedKeys.length; i += 1) {
                var k = nestedKeys[i];
                if (k === "message" && nestedErr[k] === message_1)
                    continue;
                if (isNonEmptyValue(nestedErr[k])) {
                    errorDetails[k] = nestedErr[k];
                }
            }
        }
        if (payload.details !== undefined) {
            errorDetails.details = payload.details;
        }
        else if (Array.isArray(payload.errors) && payload.errors.length > 0) {
            errorDetails.details = payload.errors;
        }
        else if (isNonEmptyValue(payload.data) &&
            typeof payload.data !== "string") {
            errorDetails.details = payload.data;
        }
        else if (typeof payload.data === "string" &&
            payload.data.trim() &&
            payload.data.trim() !== message_1) {
            errorDetails.details = payload.data.trim();
        }
        var payloadKeys = Object.keys(payload);
        for (var i = 0; i < payloadKeys.length; i += 1) {
            var k = payloadKeys[i];
            if (!ERROR_STRIP_KEYS[k] && isNonEmptyValue(payload[k]) && !(k in errorDetails)) {
                errorDetails[k] = payload[k];
            }
        }
        return {
            success: false,
            status: effectiveStatus,
            message: message_1,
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
    if (Array.isArray(payload) ||
        typeof payload !== "object" ||
        isRawEntityDocument(payload)) {
        return {
            success: true,
            status: effectiveStatus,
            message: "Success",
            data: payload,
            meta: null,
            error: null,
        };
    }
    var obj = payload;
    var message = nonEmptyString(obj.message) || nonEmptyString(obj.msg) || "Success";
    var metaObj = {};
    if (isPlainObject(obj.meta)) {
        var metaKeys = Object.keys(obj.meta);
        for (var i = 0; i < metaKeys.length; i += 1) {
            var mk = metaKeys[i];
            metaObj[mk] = obj.meta[mk];
        }
    }
    for (var i = 0; i < META_FIELDS.length; i += 1) {
        var mf = META_FIELDS[i];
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
    var countMovedToMeta = false;
    if ("count" in obj && (Array.isArray(obj.data) || Array.isArray(obj.result))) {
        metaObj.count = obj.count;
        countMovedToMeta = true;
    }
    var data = null;
    if ("data" in obj && obj.data !== undefined) {
        data = obj.data;
    }
    else if ("result" in obj && obj.result !== undefined) {
        data = obj.result;
    }
    else {
        var remaining = {};
        var objKeys = Object.keys(obj);
        for (var i = 0; i < objKeys.length; i += 1) {
            var k = objKeys[i];
            if (!ENVELOPE_STRIP_KEYS[k] && !(countMovedToMeta && k === "count") && obj[k] !== undefined) {
                remaining[k] = obj[k];
            }
        }
        data = Object.keys(remaining).length > 0 ? remaining : null;
    }
    return {
        success: true,
        status: effectiveStatus,
        message: message,
        data: data,
        meta: Object.keys(metaObj).length > 0 ? metaObj : null,
        error: null,
    };
};
exports.normalizeSdkResponse = normalizeSdkResponse;
var createErrorResponse = function (response) { return __awaiter(void 0, void 0, void 0, function () {
    var status, responseData;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                status = typeof (response === null || response === void 0 ? void 0 : response.status) === "number" ? response.status : 500;
                return [4 /*yield*/, (0, exports.readResponseBody)(response)];
            case 1:
                responseData = _a.sent();
                return [2 /*return*/, (0, exports.normalizeSdkResponse)(responseData, status)];
        }
    });
}); };
exports.createErrorResponse = createErrorResponse;
var createNetworkErrorResponse = function (error) {
    var rawMessage = typeof (error === null || error === void 0 ? void 0 : error.message) === "string" && error.message.trim()
        ? error.message.trim()
        : "Network Error";
    var message = rawMessage.replace("fetch failed", "Network Error");
    return {
        success: false,
        status: 500,
        message: message,
        data: null,
        meta: null,
        error: { code: 500 },
    };
};
exports.createNetworkErrorResponse = createNetworkErrorResponse;
var processFilterResponse = function (response) {
    return (0, exports.normalizeSdkResponse)(response, 200);
};
exports.processFilterResponse = processFilterResponse;
var processCreateItemResponse = function (response) {
    return (0, exports.normalizeSdkResponse)(response, 201);
};
exports.processCreateItemResponse = processCreateItemResponse;
var processCreateErrorResponse = function (error) { return __awaiter(void 0, void 0, void 0, function () { return __generator(this, function (_a) {
    return [2 /*return*/, (0, exports.createErrorResponse)(error)];
}); }); };
exports.processCreateErrorResponse = processCreateErrorResponse;
var processResponse = function (result) {
    return (0, exports.normalizeSdkResponse)(result, 200);
};
exports.processResponse = processResponse;
