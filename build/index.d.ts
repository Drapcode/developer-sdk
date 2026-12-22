import { Query, SearchPaginate } from "./utils/constants";
export declare enum Environment {
  PRODUCTION = "PRODUCTION",
  PREVIEW = "PREVIEW",
  BETA = "BETA",
  ALPHA = "ALPHA",
}
export interface DrapcodeApiOptions {
  xTenantId?: string;
  xSubTenantId?: string;
  authorization?: string;
  environment?: Environment | keyof typeof Environment | string;
}
export declare class DrapcodeApis {
  private seoName;
  private xTenantId?;
  private xSubTenantId?;
  private authorization?;
  private environment;
  private API_PATH;
  private readonly version;
  private protocol;
  constructor(projectSeoName: string, opts?: DrapcodeApiOptions);
  setProjectSeoName(seo_name: string): void;
  getProjectSeoName(): string;
  setAuthorization(authorization: string): void;
  getAuthorization(): string | undefined;
  setEnvironment(env: string): void;
  getEnvironment(): string | undefined;
  getVersion(): number;
  setXTenantId(tenantId: string): void;
  getXTenantId(): string | undefined;
  setXSubTenantId(subTenantId: string): void;
  getXSubTenantId(): string | undefined;
  info(): any;
  private getEnvSubdomain;
  getBaseUrl(): string;
  getHeaders(): Record<string, string>;
  private callApi;
  getAllItems(
    collectionName: string,
    reqQuery?: SearchPaginate | any,
    query?: Query[] | [],
  ): Promise<
    import("./utils/util").StandardSdkResponse<
      unknown,
      import("./utils/util").StandardSdkMeta
    >
  >;
  getAllItemsOnly(
    collectionName: string,
    reqQuery?: SearchPaginate | any,
    query?: Query[] | [],
  ): Promise<unknown>;
  getAllItemsPost(
    collectionName: string,
    reqQuery?: SearchPaginate | any,
    query?: Query[] | [],
  ): Promise<
    import("./utils/util").StandardSdkResponse<
      unknown,
      import("./utils/util").StandardSdkMeta
    >
  >;
  createItem(
    collectionName: string,
    body: any,
  ): Promise<
    import("./utils/util").StandardSdkResponse<
      unknown,
      import("./utils/util").StandardSdkMeta
    >
  >;
  getItemsWithFilter(
    collectionName: string,
    filterUuid: string,
  ): Promise<
    import("./utils/util").StandardSdkResponse<
      unknown,
      import("./utils/util").StandardSdkMeta
    >
  >;
  getItemsCountWithFilter(
    collectionName: string,
    filterUuid: string,
  ): Promise<
    import("./utils/util").StandardSdkResponse<
      unknown,
      import("./utils/util").StandardSdkMeta
    >
  >;
  getItemWithUuid(
    collectionName: string,
    itemUuid: string,
  ): Promise<
    import("./utils/util").StandardSdkResponse<
      unknown,
      import("./utils/util").StandardSdkMeta
    >
  >;
  getItemOnly(
    collectionName: string,
    itemUuid: string,
  ): Promise<
    import("./utils/util").StandardSdkResponse<
      unknown,
      import("./utils/util").StandardSdkMeta
    >
  >;
  countItemByValue(
    collectionName: string,
    fieldName: string,
    fieldValue: any,
  ): Promise<
    import("./utils/util").StandardSdkResponse<
      unknown,
      import("./utils/util").StandardSdkMeta
    >
  >;
  saveCSVData(
    collectionName: string,
    items: any[],
  ): Promise<
    import("./utils/util").StandardSdkResponse<
      unknown,
      import("./utils/util").StandardSdkMeta
    >
  >;
  validateItem(
    collectionName: string,
    item: any,
  ): Promise<
    import("./utils/util").StandardSdkResponse<
      unknown,
      import("./utils/util").StandardSdkMeta
    >
  >;
  lastItem(
    collectionName: string,
  ): Promise<
    import("./utils/util").StandardSdkResponse<
      unknown,
      import("./utils/util").StandardSdkMeta
    >
  >;
  updateItemWithUuid(
    collectionName: string,
    itemUuid: string,
    body: any,
  ): Promise<
    import("./utils/util").StandardSdkResponse<
      unknown,
      import("./utils/util").StandardSdkMeta
    >
  >;
  clearItem(
    collectionName: string,
  ): Promise<
    import("./utils/util").StandardSdkResponse<
      unknown,
      import("./utils/util").StandardSdkMeta
    >
  >;
  deleteFieldItem(
    collectionName: string,
    fieldName: string,
  ): Promise<
    import("./utils/util").StandardSdkResponse<
      unknown,
      import("./utils/util").StandardSdkMeta
    >
  >;
  deleteItemWithUuid(
    collectionName: string,
    itemUuid: string,
  ): Promise<
    import("./utils/util").StandardSdkResponse<
      unknown,
      import("./utils/util").StandardSdkMeta
    >
  >;
  bulkDeleteItems(
    collectionName: string,
    body: any,
  ): Promise<
    import("./utils/util").StandardSdkResponse<
      unknown,
      import("./utils/util").StandardSdkMeta
    >
  >;
  removeReferenceItem(
    collectionName: string,
    body: any,
  ): Promise<
    import("./utils/util").StandardSdkResponse<
      unknown,
      import("./utils/util").StandardSdkMeta
    >
  >;
  addReferenceItem(
    collectionName: string,
    body: any,
  ): Promise<
    import("./utils/util").StandardSdkResponse<
      unknown,
      import("./utils/util").StandardSdkMeta
    >
  >;
  getItemsByids(
    collectionName: string,
    body: any,
  ): Promise<
    import("./utils/util").StandardSdkResponse<
      unknown,
      import("./utils/util").StandardSdkMeta
    >
  >;
  sendEmail(
    templateId: string,
    sendTo: string,
  ): Promise<
    import("./utils/util").StandardSdkResponse<
      unknown,
      import("./utils/util").StandardSdkMeta
    >
  >;
  aboutMe(
    body: any,
  ): Promise<
    import("./utils/util").StandardSdkResponse<
      unknown,
      import("./utils/util").StandardSdkMeta
    >
  >;
}
export * from "./utils/index";
export * from "./utils/crypt";
export * from "./utils/constants";
export {
  StandardSdkStatus,
  StandardSdkMeta,
  StandardSdkErrorDetails,
  StandardSdkError,
  StandardSdkResponse,
  normalizeSdkResponse,
} from "./utils/util";
