export type StandardSdkStatus = "success" | "error";
export type StandardSdkMeta = Record<string, unknown> | null;
export interface StandardSdkErrorDetails {
    code?: string | number;
    type?: string;
    details?: unknown;
    [key: string]: unknown;
}
export type StandardSdkError = StandardSdkErrorDetails | null;
export interface StandardSdkResponse<TData = unknown, TMeta extends Record<string, unknown> | null = StandardSdkMeta> {
    status: StandardSdkStatus;
    message: string;
    data: TData | null;
    meta: TMeta;
    error: StandardSdkError;
}
export declare const isStandardSdkResponse: (value: unknown) => value is StandardSdkResponse;
export declare const readResponseBody: (response: any) => Promise<unknown>;
export declare const normalizeSdkResponse: <TData = unknown>(payload: unknown, httpStatus?: number) => StandardSdkResponse<TData>;
export declare const createErrorResponse: (response: any) => Promise<StandardSdkResponse<null>>;
export declare const createNetworkErrorResponse: (error: any) => StandardSdkResponse<null>;
export declare const processFilterResponse: (response: any) => StandardSdkResponse<unknown, StandardSdkMeta>;
export declare const processCreateItemResponse: (response: any) => StandardSdkResponse<unknown, StandardSdkMeta>;
export declare const processCreateErrorResponse: (error: any) => Promise<StandardSdkResponse<null, StandardSdkMeta>>;
export declare const processResponse: (result: any) => StandardSdkResponse<unknown, StandardSdkMeta>;
