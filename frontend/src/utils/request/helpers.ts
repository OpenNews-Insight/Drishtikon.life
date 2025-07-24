import {
  GetInstanceProps,
  InstanceModel,
  IRequestUrlProps,
  ApiDataType,
  RequestConfig,
} from "@/types";
import axios, { AxiosError, AxiosResponse } from "axios";
import { getDomainConfig } from "@/utils/shared";

// Function to detect current domain and return appropriate API base URL
const getDynamicBaseUrl = (): string => {
  // Check if we're in browser environment
  if (typeof window === 'undefined') {
    return "http://localhost:3031";
  }

  // Use domain config to get the appropriate API URL
  const domainConfig = getDomainConfig();
  
  // Return the configured API URL or fallback to constructing one
  return domainConfig.apiUrl ?? `${window.location.protocol}//${window.location.hostname}/server`;
};

export const getInstanceBaseUrl = (
  type?: InstanceModel,
  customBaseUrl?: string
) => {
  let baseURL;

  switch (type) {
    case "custom":
      baseURL = customBaseUrl;
      break;
    default:
      baseURL = `${getDynamicBaseUrl()}/api`;
      break;
  }

  return baseURL;
};

export const getInstance = ({ type, customBaseUrl }: GetInstanceProps) => {
  const baseURL = getInstanceBaseUrl(type, customBaseUrl);

  // Create the Axios instance
  const instance = axios.create({ baseURL });

  return instance;
};

const createRequestUrl = (props: IRequestUrlProps) => {
  let url: string = props?.url ?? "";

  if (props?.params && typeof props?.params === "object") {
    let questionPushed = false;
    let hasParams = false;

    Object.keys(props?.params).forEach((key) => {
      if (
        props?.params &&
        typeof props?.params[key] !== "undefined" &&
        props?.params[key]?.toString()?.trim() !== ""
      ) {
        if (!questionPushed) {
          url += "?";
          questionPushed = true;
        }

        if (hasParams) {
          url += `&`;
        }

        url += `${key}=${props?.params[key] ?? ""}`;
        hasParams = true;
      }
    });
  }

  return url;
};

const httpRequest = async (apiData: ApiDataType) => {
  const {
    instance: instanceName,
    method,
    url,
    data,
    customBaseUrl,
    onUploadProgress,
    timeout,
  } = apiData;

  const instance = getInstance({ type: instanceName, customBaseUrl });

  const defaultConfig = {
    onUploadProgress: onUploadProgress,
    ...(timeout && { timeout: timeout }),
  };

  switch (method) {
    case "get":
      return instance.get(url, { ...defaultConfig });
    case "post":
      return instance.post(url, data, { ...defaultConfig });
    case "put":
      return instance.put(url, data, { ...defaultConfig });
    case "patch":
      return instance.patch(url, data, { ...defaultConfig });
    case "delete":
      return instance.delete(url, { ...defaultConfig });

    default:
      break;
  }
};

/*
	-----------------------------------------------------------------------------
	'apiService' Function accepts two parameters, 'apiData' and 'callback':
	1. 'apiData' parameter accepts an object which has four properties 'method', 'url', 'data' & 'config'.
		1.1. 'method' (required) is the type of API endpoind and accepts only 'get' | 'post' | 'put' | 'patch' | 'delete'.
		1.2. 'url' (required) is the string of API url, excluded the baseUrl part (e.g. '/blog').
		1.3. 'data' is a payload for passing to the post, put and patch request.
		1.5. 'config' is for passing config to any requestType.
	2. 'callback' parameter is a callback function that determines, what we will do with the API response either it is resolved or rejected.
	-----------------------------------------------------------------------------
*/
const apiService = async <Model = any, ErrorModel = any>(
  apiData: ApiDataType,
  callback?: (
    data: AxiosResponse<Model> | undefined | null,
    error: AxiosError<ErrorModel> | null
  ) => void
) => {
  try {
    const data: AxiosResponse<Model> | undefined = await httpRequest(apiData);
    if (callback) {
      callback(data, null);
    } else return data;
  } catch (error: any) {
    if (callback) {
      callback(null, error);
    } else throw error;
  }
};
export {
  apiService,
  createRequestUrl,
  getDynamicBaseUrl,
  type InstanceModel,
  type ApiDataType,
  type RequestConfig,
  type GetInstanceProps,
  type AxiosResponse,
};
