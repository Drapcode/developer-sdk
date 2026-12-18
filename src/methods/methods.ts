import { Query, QueryOperation, SearchPaginate } from "../utils/constants";
import {
  createErrorResponse,
  processCreateErrorResponse,
  processCreateItemResponse,
  processFilterResponse,
  processResponse,
} from "../utils/util";

const request = async <T>(
  url: string,
  options: RequestInit,
  process: boolean = true,
): Promise<T | { code: number; error: string; message: string }> => {
  try {
    const response = await fetch(url, options);
    if (!response.ok) return await createErrorResponse(response);
    const result = await response.json();
    return process ? processResponse(result) : result;
  } catch (error: any) {
    const message = error?.message?.replace("fetch failed", "Network Error");
    return { code: 500, error: message, message };
  }
};

export const bulkCreateItems = (
  baseurl: string,
  headers: Record<string, string>,
  collectionName: string,
  body: any[],
) => {
  const url = `${baseurl}/collection/${collectionName}/bulk`;
  return request(url, {
    method: "POST",
    headers,
    body: JSON.stringify(body),
  });
};

export const countItemByValue = async (
  baseurl: string,
  headers: Record<string, string>,
  collectionName: string,
  fieldName: string,
  fieldValue: any,
) => {
  const url = `${baseurl}/collection/${collectionName}/count-by-field`;
  return request(url, {
    method: "POST",
    headers,
    body: JSON.stringify({ fieldName, fieldValue }),
  });
};

export const saveCSVData = async (
  baseurl: string,
  headers: Record<string, string>,
  collectionName: string,
  items: any[],
) => {
  const url = `${baseurl}/collection/${collectionName}/csv-items`;
  return request(url, {
    method: "POST",
    headers,
    body: JSON.stringify({ items }),
  });
};

export const validateItem = async (
  baseurl: string,
  headers: Record<string, string>,
  collectionName: string,
  item: any,
) => {
  const url = `${baseurl}/collection/${collectionName}/validate-item`;
  return request(url, {
    method: "POST",
    headers,
    body: JSON.stringify({ itemData: item }),
  });
};

export const bulkDeleteItems = async (
  baseurl: string,
  headers: Record<string, string>,
  collectionName: string,
  body: any,
) => {
  const url = `${baseurl}/collection/${collectionName}/bulkDelete`;
  return request(url, {
    method: "POST",
    headers,
    body: JSON.stringify(body),
  });
};

export const addReferenceItem = async (
  baseurl: string,
  headers: Record<string, string>,
  collectionName: string,
  data: any,
) => {
  const url = `${baseurl}/collection/${collectionName}/add-reference`;
  return request(url, {
    method: "POST",
    headers,
    body: JSON.stringify(data),
  });
};

export const removeReferenceItem = async (
  baseurl: string,
  headers: Record<string, string>,
  collectionName: string,
  data: any,
) => {
  const url = `${baseurl}/collection/${collectionName}/remove-reference`;
  return request(url, {
    method: "POST",
    headers,
    body: JSON.stringify(data),
  });
};

export const getItemOnly = async (
  baseurl: string,
  headers: Record<string, string>,
  collectionName: string,
  itemUuid: string,
) => {
  const url = `${baseurl}/collection/${collectionName}/item-only/${itemUuid}`;
  return request(url, { method: "GET", headers });
};

export const createItem = async (
  baseurl: string,
  headers: Record<string, string>,
  collectionName: string,
  body: any,
) => {
  const url = `${baseurl}/collection/${collectionName}/items`;
  try {
    const response = await fetch(url, {
      method: "POST",
      headers,
      body: JSON.stringify(body),
    });
    if (!response.ok) return await processCreateErrorResponse(response);

    const result = await response.json();
    return processCreateItemResponse(result);
  } catch (error: any) {
    const message = error?.message?.replace("fetch failed", "Network Error");
    return { code: 500, error: message, data: [], count: 0, status: "failed" };
  }
};

export const getItemsWithFilter = async (
  baseurl: string,
  headers: Record<string, string>,
  collectionName: string,
  filterUuid: string,
) => {
  const url = `${baseurl}/collection/${collectionName}/filter/${filterUuid}/items`;
  try {
    const response = await fetch(url, { method: "GET", headers });
    if (!response.ok) return await processCreateErrorResponse(response);

    const result = await response.json();
    return result;
  } catch (error: any) {
    const message = error?.message?.replace("fetch failed", "Network Error");
    return { code: 500, error: message, data: [], count: 0, status: "failed" };
  }
};

export const getItemsCountWithFilter = async (
  baseurl: string,
  headers: Record<string, string>,
  collectionName: string,
  filterUuid: string,
) => {
  const url = `${baseurl}/collection/${collectionName}/filter/${filterUuid}/count`;
  try {
    const response = await fetch(url, { method: "GET", headers });
    if (!response.ok) return await createErrorResponse(response);

    const result = await response.json();
    return processFilterResponse(result);
  } catch (error: any) {
    const message = error?.message?.replace("fetch failed", "Network Error");
    return { code: 500, error: message, data: [], count: 0, status: "failed" };
  }
};

export const getAllItems = async (
  baseurl: string,
  headers: Record<string, string>,
  collectionName: string,
  reqQuery: SearchPaginate,
  query: Query[],
) => {
  const queryParams = new URLSearchParams();

  if (reqQuery?.sortField) queryParams.append("sortField", reqQuery.sortField);
  if (reqQuery?.sortOrder) queryParams.append("sortOrder", reqQuery.sortOrder);
  if (reqQuery?.includeFields)
    queryParams.append("includeFields", reqQuery.includeFields);
  if (reqQuery?.excludeFields)
    queryParams.append("excludeFields", reqQuery.excludeFields);
  if (reqQuery?.searchTerm)
    queryParams.append("searchTerm", reqQuery.searchTerm);
  if (reqQuery?.isPagination) {
    queryParams.append("page", reqQuery.page);
    queryParams.append("limit", reqQuery.limit);
  }
  if (Array.isArray(query)) {
    query.forEach((query) => {
      const conditionString = QueryOperation[query.condition];
      const field = `${query.field}`;
      const value = `${query.value}`;
      queryParams.append(`${field}:${conditionString}`, `${value}`);
    });
  }
  const url = `${baseurl}/collection/${collectionName}/items?${queryParams.toString()}`;
  return request(url, { method: "GET", headers });
};

export const getAllItemsOnly = async (
  baseurl: string,
  headers: Record<string, string>,
  version: number,
  collectionName: string,
  reqQuery: SearchPaginate,
  query: Query[]
) => {
  const queryParams = new URLSearchParams();

  if (reqQuery?.sortField) queryParams.append("sortField", reqQuery.sortField);
  if (reqQuery?.sortOrder) queryParams.append("sortOrder", reqQuery.sortOrder);
  if (reqQuery?.searchTerm)
    queryParams.append("searchTerm", reqQuery.searchTerm);
  if (reqQuery?.isPagination) {
    queryParams.append("page", reqQuery.page);
    queryParams.append("limit", reqQuery.limit);
  }
  if (Array.isArray(query)) {
    query.forEach((query) => {
      const conditionString = QueryOperation[query.condition];
      const field = `${query.field}`;
      const value = `${query.value}`;
      queryParams.append(`${field}:${conditionString}`, `${value}`);
    });
  }
  const url = `${baseurl}/collection/${collectionName}/items-only?${queryParams.toString()}`;
  console.log("url :>> ", url);
  return request(version, url, { method: "GET", headers });
};
export const getAllItemsPost = async (
  baseurl: string,
  headers: Record<string, string>,
  collectionName: string,
  reqQuery: SearchPaginate,
  query: Query[],
) => {
  const queryParams = new URLSearchParams();

  if (reqQuery?.sortField) queryParams.append("sortField", reqQuery.sortField);
  if (reqQuery?.sortOrder) queryParams.append("sortOrder", reqQuery.sortOrder);
  if (reqQuery?.includeFields)
    queryParams.append("includeFields", reqQuery.includeFields);
  if (reqQuery?.excludeFields)
    queryParams.append("excludeFields", reqQuery.excludeFields);
  if (reqQuery?.searchTerm)
    queryParams.append("searchTerm", reqQuery.searchTerm);
  if (reqQuery?.isPagination) {
    queryParams.append("page", reqQuery.page);
    queryParams.append("limit", reqQuery.limit);
  }
  const searchBody: Record<string, string> = {};
  if (Array.isArray(query)) {
    query.forEach((body) => {
      const conditionString = QueryOperation[body.condition];
      searchBody[`${body.field}:${conditionString}`] = `${body.value}`;
    });
  }
  const url = `${baseurl}/collection/${collectionName}/items/search?${queryParams.toString()}`;
  return request(url, {
    method: "POST",
    headers,
    body: JSON.stringify(searchBody),
  });
};
export const getItemsByids = async (
  baseurl: string,
  headers: Record<string, string>,
  collectionName: string,
  body: any,
) => {
  const url = `${baseurl}/collection/${collectionName}/itemsbyids`;
  return request(url, {
    method: "POST",
    headers,
    body: JSON.stringify(body),
  });
};

export const getItemWithUuid = async (
  baseurl: string,
  headers: Record<string, string>,
  collectionName: string,
  itemId: string,
) => {
  const url = `${baseurl}/collection/${collectionName}/item/${itemId}`;
  try {
    const response = await fetch(url, { method: "GET", headers });
    if (!response.ok) return await processCreateErrorResponse(response);

    const result = await response.json();
    return result;
  } catch (error: any) {
    const message = error?.message?.replace("fetch failed", "Network Error");
    return { code: 500, error: message, data: [], count: 0, status: "failed" };
  }
};
/**
 * Final Stop
 */

export const lastItem = async (
  baseurl: string,
  headers: Record<string, string>,
  collectionName: string,
) => {
  const url = `${baseurl}/collection/${collectionName}/last-item`;
  return request(url, { method: "GET", headers });
};
/**
 * PUT Call
 */

export const updateItemWithUuid = async (
  baseurl: string,
  headers: Record<string, string>,
  collectionName: string,
  itemUuid: string,
  body: any,
) => {
  const url = `${baseurl}/collection/${collectionName}/item/${itemUuid}`;
  return request(url, {
    method: "PUT",
    headers,
    body: JSON.stringify(body),
  });
};

/**
 * DELETE Call
 */
export const deleteItemWithUuid = async (
  baseurl: string,
  headers: Record<string, string>,
  collectionName: string,
  itemUuid: string,
) => {
  const url = `${baseurl}/collection/${collectionName}/item/${itemUuid}`;
  return request(url, { method: "DELETE", headers });
};

export const clearItem = async (
  baseurl: string,
  headers: Record<string, string>,
  collectionName: string,
) => {
  const url = `${baseurl}/collection/${collectionName}/clear-item/`;
  return request(url, { method: "DELETE", headers });
};

export const deleteFieldItem = async (
  baseurl: string,
  headers: Record<string, string>,
  collectionName: string,
  fieldName: string,
) => {
  const url = `${baseurl}/collection/${collectionName}/delete-field-record/${fieldName}`;
  return request(url, { method: "DELETE", headers });
};

/**
 * EMAIL
 */
export const sendEmail = async (
  baseurl: string,
  headers: Record<string, string>,
  templateId: string,
  sendTo: any,
) => {
  const url = `${baseurl}/sendEmail/${templateId}/user/${sendTo}`;
  return request(url, { method: "POST", headers });
};

export const aboutMe = async (
  baseurl: string,
  headers: Record<string, string>,
  body: any,
) => {
  const url = `${baseurl}/user/me`;
  return request(url, {
    method: "POST",
    headers,
    body: JSON.stringify(body),
  });
};
