import { AxiosResponse } from "axios";

export type InstanceModel = "custom";

export interface GetInstanceProps {
  type?: InstanceModel;
  customBaseUrl?: string;
}

export interface ApiDataType {
  instance?: InstanceModel;
  method: "get" | "post" | "put" | "patch" | "delete";
  url: string;
  data?: any;
  customBaseUrl?: string;
  onUploadProgress?: (progressEvent: any) => void;
  timeout?: number;
}

export interface RequestConfig {
  method: ApiDataType["method"];
  url: string;
  params?: any;
  data?: any;
}

export type TRequestUrlParams = Record<
  string,
  string | number | boolean | object | null | undefined
>;

export interface IRequestUrlProps {
  url: string;
  params?: TRequestUrlParams;
}

export type ResponseType = AxiosResponse | null | undefined;
