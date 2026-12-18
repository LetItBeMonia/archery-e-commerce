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
import { Form } from "@/components/ui/form";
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
      name: "",
      description: "",
      brand_name: "",
      sku: "",
      price: 0,
      stock_quantity: 1,
      category_name: "",
      color: "",
      material: "",
      images: "",
      attributes: "",
    },
  });

  const {
    handleSubmit,
    control,
    formState: { isSubmitting },
  } = form;

  const onSubmit = (data: z.infer<typeof adminProductSchema>) => {
    try {
      console.log(data);
    } catch (e) {
      console.log("Error creating new product", e);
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
            <form id="form-rhf-demo" onSubmit={handleSubmit(onSubmit)}>
              <div className="space-y-3">
                <Label>
                  Banner Image
                  <span className="text-orange-600">*</span>
                  <p>Upload image widget</p>
                </Label>
              </div>

              <FieldGroup>
                <Controller
                  name="name"
                  control={control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="form-product-name">
                        Product Name
                        <span className="text-orange-600">*</span>
                      </FieldLabel>
                      <Input
                        {...field}
                        id="form-product-name"
                        aria-invalid={fieldState.invalid}
                        placeholder="Arrow..."
                        autoComplete="off"
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
                <Controller
                  name="description"
                  control={control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="form-rhf-demo-description">
                        Description
                      </FieldLabel>
                      <InputGroup>
                        <InputGroupTextarea
                          {...field}
                          id="form-rhf-demo-description"
                          placeholder="I'm having an issue with the login button on mobile."
                          rows={6}
                          className="min-h-24 resize-none"
                          aria-invalid={fieldState.invalid}
                        />
                        <InputGroupAddon align="block-end">
                          <InputGroupText className="tabular-nums">
                            {field.value.length}/100 characters
                          </InputGroupText>
                        </InputGroupAddon>
                      </InputGroup>
                      <FieldDescription>
                        Include steps to reproduce, expected behavior, and what
                        actually happened.
                      </FieldDescription>
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
              </FieldGroup>
            </form>
          </CardContent>
        </Card>
      </div>
    </CreateView>
  );
};

export default ProductsCreate;
