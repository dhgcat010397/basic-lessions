import { createApi, fakeBaseQuery } from "@reduxjs/toolkit/query/react";

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
}

const products: Product[] = [
  {
    id: "react-book",
    name: "React thực chiến",
    description: "Components, Hooks và tư duy xây dựng giao diện.",
    price: 320000,
  },
  {
    id: "redux-book",
    name: "Redux Toolkit",
    description: "Quản lý state ứng dụng với Redux hiện đại.",
    price: 280000,
  },
  {
    id: "testing-book",
    name: "Frontend Testing",
    description: "Viết test tập trung vào hành vi người dùng.",
    price: 350000,
  },
];

export const catalogApi = createApi({
  reducerPath: "catalogApi",
  baseQuery: fakeBaseQuery<string>(),
  tagTypes: ["Product"],
  endpoints: (builder) => ({
    getProducts: builder.query<Product[], void>({
      async queryFn() {
        await new Promise((resolve) => window.setTimeout(resolve, 300));
        return { data: products };
      },
      providesTags: ["Product"],
    }),
  }),
});

export const { useGetProductsQuery } = catalogApi;
