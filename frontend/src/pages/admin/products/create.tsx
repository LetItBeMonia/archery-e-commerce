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
import { adminProductSchema } from "@/lib/schema";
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

const ProductsCreate = () => {
  const back = useBack();

  type AdminProduct = z.infer<typeof adminProductSchema>;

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
    handleSubmit,
    control,
    formState: { isSubmitting }, // , errors
  } = form;

  const onSubmit = (data: z.infer<typeof adminProductSchema>) => {
    try {
      console.log(data);
    } catch (e) {
      console.log("Error creating new product", e);
    }
  };

  const brands = [
    { label: "Bomba", value: "Bomba" },
    { label: "Zenon", value: "Zenon" },
    { label: "Verity", value: "Verity" },
  ];

  const categories = [
    { label: "Bows", value: "Bows" },
    { label: "Arrows", value: "Arrows" },
    { label: "Accesories", value: "Accesories" },
  ];

  const productPublicId = form.watch("images");

  const setProductImage = (file: any, field: any) => {
    if (file) {
      field.onChange(file.url);
      form.setValue("images", file.publicId, {
        shouldValidate: true,
        shouldDirty: true,
      });
    } else {
      field.onChange("");
      form.setValue("images", "", {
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
              <Controller
                name="images"
                control={control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form_description">
                      Product images
                      <span className="text-orange-600">*</span>
                    </FieldLabel>

                    <UploadWidget
                      value={
                        field.value
                          ? {
                              url: field.value,
                              publicId: productPublicId ?? "",
                            }
                          : null
                      }
                      onChange={(file: any) => setProductImage(file, field)}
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

                {/* Field: brand name */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <Controller
                    name="brand_name"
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
                        <Select
                          onValueChange={(value) => field.onChange(value)}
                          value={field?.value?.toString()}
                        >
                          <SelectTrigger className="w-full">
                            <SelectValue
                              placeholder="Select a brand"
                              aria-invalid={fieldState.invalid}
                            />
                          </SelectTrigger>

                          <SelectContent>
                            <SelectGroup>
                              {brands.map((brand) => (
                                <SelectItem
                                  key={brand.value}
                                  value={brand.value}
                                >
                                  {brand.label}
                                </SelectItem>
                              ))}
                            </SelectGroup>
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
                    name="category_name"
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
                          onValueChange={(value) => field.onChange(value)}
                          value={field?.value?.toString()}
                        >
                          <SelectTrigger className="w-full">
                            <SelectValue
                              placeholder="Select a category"
                              aria-invalid={fieldState.invalid}
                            />
                          </SelectTrigger>

                          <SelectContent>
                            <SelectGroup>
                              {categories.map((category) => (
                                <SelectItem
                                  key={category.value}
                                  value={category.value}
                                >
                                  {category.label}
                                </SelectItem>
                              ))}
                            </SelectGroup>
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
            </form>
          </CardContent>

          <CardFooter className="flex gap-2.5">
            <Button type="submit" form="form_create_product">
              Submit
            </Button>
          </CardFooter>
        </Card>
      </div>
    </CreateView>
  );
};

export default ProductsCreate;
