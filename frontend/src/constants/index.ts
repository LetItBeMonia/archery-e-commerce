export const USER_ROLES = {
  CUSTOMER: "customer",
  ADMIN: "admin",
};

export const ROLE_OPTIONS = [
  {
    value: USER_ROLES.CUSTOMER,
    label: "Customer",
  },
  {
    value: USER_ROLES.ADMIN,
    label: "Admin",
  },
];

export const CATEGORIES = ["Bows", "Arrows", "Accessories"] as const;

export const CATEGORIES_OPTIONS = CATEGORIES.map((categ) => ({
  value: categ,
  label: categ,
}));

const getEnvVar = (value: string | undefined, envName: string): string => {
  if (!value?.trim()) {
    throw new Error(`${envName} is not configured. Set it in your .env file.`);
  }

  return value;
};

// Cloudinary
export const CLOUDINARY_UPLOAD_URL = getEnvVar(
  import.meta.env.VITE_CLOUDINARY_UPLOAD_URL,
  "VITE_CLOUDINARY_UPLOAD_URL",
);
export const CLOUDINARY_CLOUD_NAME = getEnvVar(
  import.meta.env.VITE_CLOUDINARY_CLOUD_NAME,
  "VITE_CLOUDINARY_CLOUD_NAME",
);
export const CLOUDINARY_UPLOAD_PRESET = getEnvVar(
  import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET,
  "VITE_CLOUDINARY_UPLOAD_PRESET",
);

export const BACKEND_BASE_URL = getEnvVar(
  import.meta.env.VITE_BACKEND_BASE_URL,
  "VITE_BACKEND_BASE_URL",
);

// export const BASE_URL = getEnvVar(import.meta.env.VITE_API_URL, "VITE_API_URL");
// export const ACCESS_TOKEN_KEY = getEnvVar(
//   import.meta.env.VITE_ACCESS_TOKEN_KEY,
//   "VITE_ACCESS_TOKEN_KEY",
// );
// export const REFRESH_TOKEN_KEY = getEnvVar(
//   import.meta.env.VITE_REFRESH_TOKEN_KEY,
//   "VITE_REFRESH_TOKEN_KEY",
// );

// export const REFRESH_TOKEN_URL = `${BASE_URL}/refresh-token`;
