import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse, InternalAxiosRequestConfig } from 'axios';
import { ResponseResult } from '../types';

const instance: AxiosInstance = axios.create({
  baseURL: 'http://localhost:8080',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

instance.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem('token');
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

instance.interceptors.response.use(
  (response: AxiosResponse<ResponseResult<unknown>>) => {
    const { data } = response;
    if (data.code === 200) {
      return response;
    }
    return Promise.reject(new Error(data.message || '请求失败'));
  },
  (error) => {
    if (error.response) {
      const { status } = error.response;
      switch (status) {
        case 401:
          localStorage.removeItem('token');
          window.location.href = '/login';
          break;
        case 403:
          console.error('没有权限访问');
          break;
        case 404:
          console.error('请求资源不存在');
          break;
        case 500:
          console.error('服务器错误');
          break;
        default:
          console.error('网络错误');
      }
    }
    return Promise.reject(error);
  }
);

export const get = <T>(url: string, config?: AxiosRequestConfig): Promise<AxiosResponse<ResponseResult<T>>> => {
  return instance.get(url, config);
};

export const post = <T>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<AxiosResponse<ResponseResult<T>>> => {
  return instance.post(url, data, config);
};

export const put = <T>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<AxiosResponse<ResponseResult<T>>> => {
  return instance.put(url, data, config);
};

export const del = <T>(url: string, config?: AxiosRequestConfig): Promise<AxiosResponse<ResponseResult<T>>> => {
  return instance.delete(url, config);
};

export default instance;
