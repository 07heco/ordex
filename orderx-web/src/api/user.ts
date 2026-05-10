import { get, post, put, del } from '../utils/request';
import { User, LoginResponse, UserRegisterDTO, UserLoginDTO, UserUpdateDTO, ChangePasswordDTO } from '../types';

export const register = (data: UserRegisterDTO) => {
  return post<User>('/api/user/register', data);
};

export const login = (data: UserLoginDTO) => {
  return post<LoginResponse>('/api/user/login', data);
};

export const getUserById = (id: number) => {
  return get<User>(`/api/user/get/${id}`);
};

export const getUserByUsername = (username: string) => {
  return get<User>('/api/user/getByUsername', { params: { username } });
};

export const updateUser = (id: number, data: UserUpdateDTO) => {
  return put<User>(`/api/user/update/${id}`, data);
};

export const changePassword = (id: number, data: ChangePasswordDTO) => {
  return post<boolean>(`/api/user/changePassword/${id}`, data);
};

export const deleteUser = (id: number) => {
  return del<boolean>(`/api/user/delete/${id}`);
};
