import { ListView } from "@/components/refine-ui/views/list-view";
import { Breadcrumb } from "@/components/refine-ui/layout/breadcrumb";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useState } from "react";

const ProductsList = () => {
  const [searchQuery, setsearchQuery] = useState("");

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
        </div>
      </div>
    </ListView>
  );
};

export default ProductsList;
