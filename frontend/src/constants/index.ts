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

export const BACKEND_BASE_URL = import.meta.env.VITE_BACKEND_BASE_URL;
