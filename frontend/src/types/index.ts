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

// Cloudinary Widget Integration Types
declare global {
  interface CloudinaryUploadWidgetResults {
    event: string;
    info: {
      secure_url: string;
      public_id: string;
      delete_token?: string;
      resource_type: string;
      original_filename: string;
    };
  }

  interface CloudinaryWidget {
    open: () => void;
  }

  interface Window {
    cloudinary?: {
      createUploadWidget: (
        options: Record<string, unknown>,
        callback: (
          error: unknown,
          result: CloudinaryUploadWidgetResults,
        ) => void,
      ) => CloudinaryWidget;
    };
  }
}

export interface UploadWidgetValue {
  url: string;
  publicId: string;
}

export interface UploadWidgetProps {
  value?: UploadWidgetValue | null;
  onChange?: (value: UploadWidgetValue | null) => void;
  disabled?: boolean;
}
