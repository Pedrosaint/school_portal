import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { getSecureItem } from "../../../utils/secureStorage";

const BASE_URL = import.meta.env.VITE_API_BASE_URL;


export interface StudentsLoginRequest {
  email: string;
}

export interface StudentsLoginResponse {
  success: boolean
  message: string
  data: Data
}

export interface Data {
  token: string
  admission: Admission
}

export interface Admission {
  id: string
  surname: string
  firstname: string
  email: string
  status: string
}


export const authApi = createApi({
  reducerPath: "authApi",
  baseQuery: fetchBaseQuery({
    baseUrl: BASE_URL,
    prepareHeaders: (headers) => {
      const token = getSecureItem("token");
      if (token) {
        headers.set("authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  endpoints: (builder) => ({
    studentLogin: builder.mutation<StudentsLoginResponse, StudentsLoginRequest>({
      query: (credentials) => ({
        url: "/students/login",
        method: "POST",
        body: credentials,
      }),
    }),
  }),
});

export const { useStudentLoginMutation } = authApi;
