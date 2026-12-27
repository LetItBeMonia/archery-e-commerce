import { ListView } from "@/components/refine-ui/views/list-view";
import { Breadcrumb } from "@/components/refine-ui/layout/breadcrumb";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useMemo, useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CATEGORIES_OPTIONS } from "@/constants";
import { CreateButton } from "@/components/refine-ui/buttons/create";
import { DataTable } from "@/components/refine-ui/data-table/data-table";
import { AdminProduct } from "@/types";
import { useTable } from "@refinedev/react-table";
import { ColumnDef } from "@tanstack/react-table";
import { Badge } from "@/components/ui/badge";

const ProductsList = () => {
  const [searchQuery, setsearchQuery] = useState("");
  const [selectedCategory, setselectedCategory] = useState("all");

  const categoryFilters =
    selectedCategory === "all"
      ? []
      : [
          {
            field: "category_name",
            operator: "eq" as const,
            value: selectedCategory,
          },
        ];

  const searchFilters = searchQuery
    ? [
        {
          field: "name",
          operator: "contains" as const,
          value: searchQuery,
        },
        {
          field: "brand_name",
          operator: "contains" as const,
          value: searchQuery,
        },
      ]
    : [];

  const productsColumns = useMemo<ColumnDef<AdminProduct>[]>(
    () => [
      {
        id: "sku",
        accessorKey: "sku",
        size: 100,
        header: () => <p className="column-title ml-2">SKU</p>,
        cell: ({ getValue }) => <Badge>{getValue<string>()}</Badge>,
      },
      {
        id: "name",
        accessorKey: "name",
        size: 200,
        header: () => <p className="column-title">Name</p>,
        cell: ({ getValue }) => (
          <span className="text-foreground">{getValue<string>()}</span>
        ),
        filterFn: "includesString",
      },
      {
        id: "brand_name",
        accessorKey: "brand_name",
        size: 150,
        header: () => <p className="column-title">Brand</p>,
        cell: ({ getValue }) => (
          <span className="text-foreground">{getValue<string>()}</span>
        ),
      },
      {
        id: "category_name",
        accessorKey: "category_name",
        size: 150,
        header: () => <p className="column-title">Category</p>,
        cell: ({ getValue }) => (
          <Badge variant="secondary">{getValue<string>()}</Badge>
        ),
      },
      {
        id: "description",
        accessorKey: "description",
        size: 300,
        header: () => <p className="column-title">Description</p>,
        cell: ({ getValue }) => (
          <span className="truncate line-clamp-2">{getValue<string>()}</span> // TODO: line-clamp-2 nie działa
        ),
      },
      {
        id: "price",
        accessorKey: "price",
        size: 100,
        header: () => <p className="column-title">Price</p>,
        cell: ({ getValue }) => (
          <span className="text-foreground">
            ${getValue<number>().toFixed(2)}
          </span>
        ),
      },
      {
        id: "stock_quantity",
        accessorKey: "stock_quantity",
        size: 100,
        header: () => <p className="column-title">Stock quantity</p>,
        cell: ({ getValue }) => (
          <span className="text-foreground">{getValue<number>()}</span>
        ),
      },
      {
        id: "color",
        accessorKey: "color",
        size: 100,
        header: () => <p className="column-title">Color</p>,
        cell: ({ getValue }) => (
          <span className="text-foreground">{getValue<string>()}</span>
        ),
      },
      {
        id: "material",
        accessorKey: "material",
        size: 150,
        header: () => <p className="column-title">Material</p>,
        cell: ({ getValue }) => (
          <span className="text-foreground">{getValue<string>()}</span>
        ),
      },
    ],
    [],
  );

  const productsTable = useTable<AdminProduct>({
    columns: productsColumns,
    refineCoreProps: {
      resource: "products",
      pagination: { pageSize: 10, mode: "server" },
      filters: {
        permanent: [...categoryFilters, ...searchFilters],
      },
      sorters: { initial: [{ field: "id", order: "desc" }] },
    },
  });

  return (
    <ListView>
      <Breadcrumb />

      <h1 className="page-title">Products</h1>

      <div className="intro-row">
        <p>Quick access to essential metrics and management tools.</p>

        <div className="actions-row">
          <div className="search-field">
            <Search className="search-icon" />
            <Input
              type="text"
              placeholder="Search by name..."
              className="pl-10 w-full"
              value={searchQuery}
              onChange={(e) => setsearchQuery(e.target.value)}
            />
          </div>

          <div className="flex gap-2 w-full sm:w-auto">
            <Select
              value={selectedCategory}
              onValueChange={setselectedCategory}
            >
              <SelectTrigger>
                <SelectValue placeholder="Filter by category" />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="all">All categories</SelectItem>

                {CATEGORIES_OPTIONS.map((category) => (
                  <SelectItem key={category.value} value={category.value}>
                    {category.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <CreateButton />
          </div>
        </div>
      </div>

      <DataTable table={productsTable}></DataTable>
    </ListView>
  );
};

export default ProductsList;
