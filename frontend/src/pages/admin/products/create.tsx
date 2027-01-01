import { Breadcrumb } from "@/components/refine-ui/layout/breadcrumb";
import { CreateView } from "@/components/refine-ui/views/create-view";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { HttpError, useBack } from "@refinedev/core";
import { Form, FormItem, FormMessage } from "@/components/ui/form";
import { Controller } from "react-hook-form";
import { useForm } from "@refinedev/react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { adminProductSchema, type AdminProduct } from "@/lib/schema";
import * as z from "zod";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupText,
  InputGroupTextarea,
} from "@/components/ui/input-group";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import UploadWidget from "@/components/upload-widget";
import { FormLabel } from "radix-ui/form";
import { useState } from "react";
import { UploadWidgetValue } from "@/types";

const ProductsCreate = () => {
  const back = useBack();

  const form = useForm<AdminProduct, HttpError, AdminProduct>({
    resolver: zodResolver(adminProductSchema),
    refineCoreProps: {
      resource: "products",
      action: "create",
    },
    defaultValues: {
      // name: "",
      // description: "",
      // brand_name: "",
      // sku: "",
      // price: 0,
      // stock_quantity: 0,
      // category_name: "",
      // color: "",
      // material: "",
      // images: "",
      // attributes: "",
    },
  });

  const {
    refineCore: { onFinish },
    handleSubmit,
    control,
    formState: { isSubmitting },
  } = form;

  const onSubmit = async (data: z.infer<typeof adminProductSchema>) => {
    try {
      console.log(data);
      await onFinish(data);
    } catch (err) {
      console.log("Error creating new product", err);
    }
  };

  const brands = [
    { label: "Bomba", value: "Bomba", id: 1 },
    { label: "Zenon", value: "Zenon", id: 2 },
    // { label: "Verity", value: "Verity" },
  ];

  const categories = [
    { label: "Bows", value: "Bows", id: 1 },
    { label: "Arrows", value: "Arrows", id: 2 },
    { label: "Accesories", value: "Accesories", id: 3 },
  ];

  const productPublicId = form.watch("images");

  const setProductImage = (file: UploadWidgetValue | null, field: any) => {
    if (file) {
      const updatedImages = [...(field.value ?? []), file];

      form.setValue("images", updatedImages, {
        shouldValidate: true,
        shouldDirty: true,
      });
    } else {
      const updatedImages = (field.value ?? []).slice(0, -1);

      form.setValue("images", updatedImages, {
        shouldValidate: true,
        shouldDirty: true,
      });
    }
  };

  return (
    <CreateView className="class-view">
      <Breadcrumb />

      <h1 className="page-title">Create a product</h1>

      <div className="intro-row">
        <p>Provide the required information below to add a product.</p>
        <Button onClick={back}>Go back</Button>
      </div>

      <Separator />

      <div className="my-4 flex items-center">
        <Card className="class-form-card">
          <CardHeader className="relative z-10">
            <CardTitle className="text-2xl pb-0 font-bold">
              Fill out the form
            </CardTitle>
          </CardHeader>

          <Separator />

          <CardContent className="mt-7">
            <form id="form_create_product" onSubmit={handleSubmit(onSubmit)}>
              {/* Field: images */}
              <Controller
                name="images"
                control={control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form_description">
                      Product images
                      {/* <span className="text-orange-600">*</span> */}
                    </FieldLabel>

                    <UploadWidget
                      value={field.value ?? []}
                      onChange={(file) => setProductImage(file, field)}
                    />
                    {/* <FormMessage />  ?????? */}

                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              <FieldGroup>
                {/* Field: name */}
                <Controller
                  name="name"
                  control={control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="form_product_name">
                        Product Name
                        <span className="text-orange-600">*</span>
                      </FieldLabel>
                      <Input
                        {...field}
                        id="form_product_name"
                        aria-invalid={fieldState.invalid}
                        placeholder="Enter name"
                        autoComplete="off"
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />

                {/* Field: description */}
                <Controller
                  name="description"
                  control={control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="form_description">
                        Description
                        <span className="text-orange-600">*</span>
                      </FieldLabel>
                      <Textarea
                        {...field}
                        id="form_description"
                        placeholder="Enter product's description"
                        rows={6}
                        className="min-h-24 resize-none"
                        aria-invalid={fieldState.invalid}
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />

                {/* Field: TODO: brand id now but enevtually => brand name */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <Controller
                    name="brand_id"
                    control={control}
                    render={({ field, fieldState }) => (
                      <Field
                        className="w-full"
                        data-invalid={fieldState.invalid}
                      >
                        <FieldLabel>
                          Brand
                          <span className="text-orange-600">*</span>
                        </FieldLabel>
                        <Select // to komponent z shadcn
                          onValueChange={(value) =>
                            field.onChange(Number(value))
                          }
                          value={field?.value?.toString()} // tu musi być zawsze string // field.value to wartość pola z react-hook-forma
                        >
                          <SelectTrigger className="w-full">
                            <SelectValue
                              placeholder="Select a brand"
                              aria-invalid={fieldState.invalid}
                            />
                          </SelectTrigger>

                          <SelectContent>
                            {brands.map((brand) => (
                              <SelectItem
                                key={brand.id}
                                value={brand.id.toString()}
                              >
                                {brand.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        {fieldState.invalid && (
                          <FieldError errors={[fieldState.error]} />
                        )}
                      </Field>
                    )}
                  />

                  {/* Field: category name */}
                  <Controller
                    name="category_id"
                    control={control}
                    render={({ field, fieldState }) => (
                      <Field
                        className="w-full"
                        data-invalid={fieldState.invalid}
                      >
                        <FieldLabel>
                          Category
                          <span className="text-orange-600">*</span>
                        </FieldLabel>

                        <Select
                          onValueChange={(value) =>
                            field.onChange(Number(value))
                          }
                          value={field?.value?.toString()}
                        >
                          <SelectTrigger className="w-full">
                            <SelectValue
                              placeholder="Select a category"
                              aria-invalid={fieldState.invalid}
                            />
                          </SelectTrigger>

                          <SelectContent>
                            {categories.map((category) => (
                              <SelectItem
                                key={category.value}
                                value={category.id.toString()}
                              >
                                {category.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        {fieldState.invalid && (
                          <FieldError errors={[fieldState.error]} />
                        )}
                      </Field>
                    )}
                  />
                </div>

                {/* Field: sku */}
                <Controller
                  name="sku"
                  control={control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="form_sku">
                        SKU
                        <span className="text-orange-600">*</span>
                      </FieldLabel>
                      <Input
                        {...field}
                        id="form_sku"
                        aria-invalid={fieldState.invalid}
                        placeholder="Enter sku"
                        autoComplete="off"
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />

                {/* Field: price */}
                <Controller
                  name="price"
                  control={control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="form_price">
                        Price ($)
                        <span className="text-orange-600">*</span>
                      </FieldLabel>
                      <Input
                        {...field}
                        id="form_price"
                        aria-invalid={fieldState.invalid}
                        type="number"
                        onChange={(e) => field.onChange(e.target.valueAsNumber)}
                        placeholder="Enter price"
                        autoComplete="off"
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />

                {/* Field: stock_quantity */}
                <Controller
                  name="stock_quantity"
                  control={control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="form_stock_quantity">
                        Stock quantity
                        <span className="text-orange-600">*</span>
                      </FieldLabel>
                      <Input
                        {...field}
                        id="form_stock_quantity"
                        type="number"
                        onChange={(e) => field.onChange(e.target.valueAsNumber)}
                        aria-invalid={fieldState.invalid}
                        placeholder="Enter stock quantity"
                        autoComplete="off"
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />

                {/* Field: color */}
                <Controller
                  name="color"
                  control={control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="form_color">Color</FieldLabel>
                      <Input
                        {...field}
                        id="form_color"
                        aria-invalid={fieldState.invalid}
                        placeholder="Enter color"
                        autoComplete="off"
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />

                {/* Field: material */}
                <Controller
                  name="material"
                  control={control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="form_material">Material</FieldLabel>
                      <Input
                        {...field}
                        id="form_material"
                        aria-invalid={fieldState.invalid}
                        placeholder="Enter material"
                        autoComplete="off"
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
              </FieldGroup>

              <Button
                type="submit"
                size="lg"
                disabled={isSubmitting}
                className="mt-9 w-full"
              >
                {isSubmitting ? "Creating..." : "Create Product"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </CreateView>
  );
};

export default ProductsCreate;
