import { Query, SearchPaginate } from "../utils/constants";
import { StandardSdkResponse } from "../utils/util";
export declare const bulkCreateItems: (
  baseurl: string,
  headers: Record<string, string>,
  collectionName: string,
  body: any[],
) => Promise<
  StandardSdkResponse<unknown, import("../utils/util").StandardSdkMeta>
>;
export declare const countItemByValue: (
  baseurl: string,
  headers: Record<string, string>,
  collectionName: string,
  fieldName: string,
  fieldValue: any,
) => Promise<
  StandardSdkResponse<unknown, import("../utils/util").StandardSdkMeta>
>;
export declare const saveCSVData: (
  baseurl: string,
  headers: Record<string, string>,
  collectionName: string,
  items: any[],
) => Promise<
  StandardSdkResponse<unknown, import("../utils/util").StandardSdkMeta>
>;
export declare const validateItem: (
  baseurl: string,
  headers: Record<string, string>,
  collectionName: string,
  item: any,
) => Promise<
  StandardSdkResponse<unknown, import("../utils/util").StandardSdkMeta>
>;
export declare const bulkDeleteItems: (
  baseurl: string,
  headers: Record<string, string>,
  collectionName: string,
  body: any,
) => Promise<
  StandardSdkResponse<unknown, import("../utils/util").StandardSdkMeta>
>;
export declare const addReferenceItem: (
  baseurl: string,
  headers: Record<string, string>,
  collectionName: string,
  data: any,
) => Promise<
  StandardSdkResponse<unknown, import("../utils/util").StandardSdkMeta>
>;
export declare const removeReferenceItem: (
  baseurl: string,
  headers: Record<string, string>,
  collectionName: string,
  data: any,
) => Promise<
  StandardSdkResponse<unknown, import("../utils/util").StandardSdkMeta>
>;
export declare const getItemOnly: (
  baseurl: string,
  headers: Record<string, string>,
  collectionName: string,
  itemUuid: string,
) => Promise<
  StandardSdkResponse<unknown, import("../utils/util").StandardSdkMeta>
>;
export declare const createItem: (
  baseurl: string,
  headers: Record<string, string>,
  collectionName: string,
  body: any,
) => Promise<
  StandardSdkResponse<unknown, import("../utils/util").StandardSdkMeta>
>;
export declare const getItemsWithFilter: (
  baseurl: string,
  headers: Record<string, string>,
  collectionName: string,
  filterUuid: string,
) => Promise<
  StandardSdkResponse<unknown, import("../utils/util").StandardSdkMeta>
>;
export declare const getItemsCountWithFilter: (
  baseurl: string,
  headers: Record<string, string>,
  collectionName: string,
  filterUuid: string,
) => Promise<
  StandardSdkResponse<unknown, import("../utils/util").StandardSdkMeta>
>;
export declare const getAllItems: (
  baseurl: string,
  headers: Record<string, string>,
  collectionName: string,
  reqQuery: SearchPaginate,
  query: Query[],
) => Promise<
  StandardSdkResponse<unknown, import("../utils/util").StandardSdkMeta>
>;
export declare const getAllItemsOnly: (
  baseurl: string,
  headers: Record<string, string>,
  collectionName: string,
  reqQuery: SearchPaginate,
  query: Query[],
) => Promise<unknown>;
export declare const getAllItemsPost: (
  baseurl: string,
  headers: Record<string, string>,
  collectionName: string,
  reqQuery: SearchPaginate,
  query: Query[],
) => Promise<
  StandardSdkResponse<unknown, import("../utils/util").StandardSdkMeta>
>;
export declare const getItemsByids: (
  baseurl: string,
  headers: Record<string, string>,
  collectionName: string,
  body: any,
) => Promise<
  StandardSdkResponse<unknown, import("../utils/util").StandardSdkMeta>
>;
export declare const getItemWithUuid: (
  baseurl: string,
  headers: Record<string, string>,
  collectionName: string,
  itemId: string,
) => Promise<
  StandardSdkResponse<unknown, import("../utils/util").StandardSdkMeta>
>;
/**
 * Final Stop
 */
export declare const lastItem: (
  baseurl: string,
  headers: Record<string, string>,
  collectionName: string,
) => Promise<
  StandardSdkResponse<unknown, import("../utils/util").StandardSdkMeta>
>;
/**
 * PUT Call
 */
export declare const updateItemWithUuid: (
  baseurl: string,
  headers: Record<string, string>,
  collectionName: string,
  itemUuid: string,
  body: any,
) => Promise<
  StandardSdkResponse<unknown, import("../utils/util").StandardSdkMeta>
>;
/**
 * DELETE Call
 */
export declare const deleteItemWithUuid: (
  baseurl: string,
  headers: Record<string, string>,
  collectionName: string,
  itemUuid: string,
) => Promise<
  StandardSdkResponse<unknown, import("../utils/util").StandardSdkMeta>
>;
export declare const clearItem: (
  baseurl: string,
  headers: Record<string, string>,
  collectionName: string,
) => Promise<
  StandardSdkResponse<unknown, import("../utils/util").StandardSdkMeta>
>;
export declare const deleteFieldItem: (
  baseurl: string,
  headers: Record<string, string>,
  collectionName: string,
  fieldName: string,
) => Promise<
  StandardSdkResponse<unknown, import("../utils/util").StandardSdkMeta>
>;
/**
 * EMAIL
 */
export declare const sendEmail: (
  baseurl: string,
  headers: Record<string, string>,
  templateId: string,
  sendTo: any,
) => Promise<
  StandardSdkResponse<unknown, import("../utils/util").StandardSdkMeta>
>;
export declare const aboutMe: (
  baseurl: string,
  headers: Record<string, string>,
  body: any,
) => Promise<
  StandardSdkResponse<unknown, import("../utils/util").StandardSdkMeta>
>;
