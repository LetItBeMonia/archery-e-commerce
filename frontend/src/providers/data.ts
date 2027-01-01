import { createDataProvider, CreateDataProviderOptions } from "@refinedev/rest";
import { BACKEND_BASE_URL } from "@/constants";
import { ListResponse } from "@/types";

if (!BACKEND_BASE_URL)
  throw new Error(
    "BACKEND_BASE_URL in not configured. Please set VITE_BACKEND_BASE_URL in your .env file.",
  );

const options: CreateDataProviderOptions = {
  getList: {
    getEndpoint: ({ resource }) => `admin/${resource}`,

    buildQueryParams: async ({ resource, pagination, filters }) => {
      const page = pagination?.currentPage ?? 1;
      const pageSize = pagination?.pageSize ?? 10;

      const params: Record<string, string | number> = { page, limit: pageSize };

      filters?.forEach((filter) => {
        const field = "field" in filter ? filter.field : "";
        const value = String(filter.value);

        if (resource === "products") {
          if (field === "category_name") params.category_name = value;
          if (field === "name" || field === "brand_name" || field === "sku")
            params.search = value;
        }
      });

      return params;
    },

    mapResponse: async (response) => {
      const payload: ListResponse = await response.clone().json();
      return payload.data ?? [];
    },

    getTotalCount: async (response) => {
      const payload: ListResponse = await response.clone().json();
      return payload.totalItems ?? payload.data?.length ?? 0;
    },
  },
  create: {
    getEndpoint: ({ resource }) => `admin/${resource}`,
  },
};

const { dataProvider } = createDataProvider(BACKEND_BASE_URL, options);

export { dataProvider };
