import * as z from "zod";

// form data schema
export const adminProductSchema = z.object({
  name: z.string().min(1, "Name must be at least 1 character"),
  description: z.string().min(5, "Name must be at least 5 characters"),
  brand_id: z.number().nonnegative().step(1),
  // brand_name: z.string().min(1, "Name must be at least 1 character"),
  // category_name: z
  //   .string()
  //   .min(2, "Name must be at least 2 characters")
  //   .optional(),
  category_id: z.number().nonnegative().step(1),
  sku: z.string().min(2, "Name must be at least 2 character"),
  price: z.number().nonnegative(),
  stock_quantity: z.number().nonnegative().step(1),
  color: z.string().min(3, "Name must be at least 3 characters").optional(),
  material: z.string().min(3, "Name must be at least 3 characters").optional(),
  images: z
    .array(
      z.object({
        url: z.string(),
        publicId: z.string(),
      }),
    )
    .optional(),
  // attributes: z.array(z.string()).nullable().optional(),
  attributes: z.string().optional(),
});

export type AdminProduct = z.infer<typeof adminProductSchema>;
