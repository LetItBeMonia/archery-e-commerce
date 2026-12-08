import { MOCK_PRODUCTS } from "@/constants/mock-data.ts";
import {
  BaseRecord,
  DataProvider,
  GetListParams,
  GetListResponse,
} from "@refinedev/core";

export const dataProvider: DataProvider = {
  getList: async <TData extends BaseRecord = BaseRecord>({
    resource,
  }: GetListParams): Promise<GetListResponse<TData>> => {
    if (resource !== "products") {
      return { data: [] as TData[], total: 0 };
    }
    return {
      data: MOCK_PRODUCTS as unknown as TData[],
      total: MOCK_PRODUCTS.length,
    };
  },

  getOne: () => {
    throw new Error("Not implemented");
  },
  update: () => {
    throw new Error("Not implemented");
  },
  create: () => {
    throw new Error("Not implemented");
  },
  deleteOne: () => {
    throw new Error("Not implemented");
  },

  getApiUrl: () => "",
};

// export const dataProvider: DataProvider = {
//   getOne: () => {
//     throw new Error("Not implemented");
//   },
//   update: () => {
//     throw new Error("Not implemented");
//   },
//   getList: () => {
//     throw new Error("Not implemented");
//   },
//   create: () => {
//     throw new Error("Not implemented");
//   },
//   deleteOne: () => {
//     throw new Error("Not implemented");
//   },
//   getApiUrl: () => "",
// };
