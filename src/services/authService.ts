import api from "../api/axios";
import axios from "axios";
import {tokenManager} from '../auth/tokenManger';
import { ApiError } from "./errors/errors";
import { handleApiError } from "./errors/errorCodes";

export const login = async (
  email: string,
  password: string
) => {
  try {
    const response = await api.post(
      "/api/login",
      { email, password }
    );

    const data = response.data;

    if (!data?.accessToken) {
      throw new ApiError(
        "Invalid server response"
      );
    }

    tokenManager.set(data.accessToken);

    return data.user;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      handleApiError(error);
    }

    throw new ApiError(
      "Network error or unknown error"
    );
  }
};
export const refresh = async (
    refreshToken: string
) => {
    const response = await api.post(
        "/api/refresh",
        {
            refreshToken,
        }
    );

    return response.data;
};
export const getMe = async (
    accessToken: string
) => {
    const response = await api.post(
        "/api/me",
        {
            accessToken,
        }
    );

    return response.data;
};
export const logout = async () => {
    const response = await api.post("/api/logout");

    return response.data;
};
export const register = async ({
    email,
    password,
    name,
    accessToken
}: {
    email: string;
    password: string;
    name: string;
    accessToken: string;
}) => {
    const response = await api.post("/api/register", {
        email,
        password,
        name,
        accessToken
    });

    return response.data;
};
export const updateProfile = async ({
    name,
    email,
    accessToken
}: {
    name: string;
    email: string;
    accessToken: string;
}) => {
    const response = await api.post(
        "/api/user/update",
        {
            name,
            email,
            accessToken
        }
    );

    return response.data;
};
export const getAdminUsers = async ({
    accessToken
}: {
    accessToken: string;

}) => {
    const response = await api.get(
        "/api/admin/users",
        {
            headers: {
                Authorization: `Bearer ${accessToken}`,
            },
        }
    );

    return response.data;
};
export const deleteUser = async ({
    accessToken,
    id
}: {
    accessToken: string;
    id: number;
}) => {
    const response = await api.post(
        "/api/admin/users/delete",
        {
            id,
            accessToken
        },
    );

    return response.data;
};