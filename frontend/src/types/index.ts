import { WeekNumberLabel } from "react-day-picker";
import { StringValidation } from "zod";

export type Product = {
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
