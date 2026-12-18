export type AdminProduct = {
  id: number;
  name: string;
  description: string;
  brand: string;
  category: string;
  sku: string;
  price: number;
  stock_quantity: number;
  color: string;
  material: string;
  //   images: string; // ?  zdefiniować nowy typ? TODO:
  //   attributes: string; // ? zdefiniować nowy typ? TODO:
  createdAt: string;
  updatedAt: string;
};

export type ListResponse<T = unknown> = {
  data?: T[];
  pagination?: {
    page: number;
    limit: number;
    totalPages: number;
  };
  totalItems?: number;
};

export type CreateResponse<T = unknown> = {
  data?: T;
};

export type GetOneResponse<T = unknown> = {
  data?: T;
};

export type Category = {
  id: number;
  name: string;
  description: string;
};

export enum UserRole {
  CUSTOMER = "customer",
  ADMIN = "admin",
}

export type User = {
  id: string;
  createdAt: string;
  updatedAt: string;
  email: string;
  phone_number: string;
  name: string;
  surname: string;
  role: UserRole;
  // image?: string;
  // imageCldPubId?: string;
  // department?: string;
};
