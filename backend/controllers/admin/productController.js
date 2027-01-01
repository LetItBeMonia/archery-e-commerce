import { pool } from "../../db/index.js";

// TODO: later: implement child categories logic
export const getProductsAdmin = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      search,
      categoryName,
      sort = "id",
      order = "desc",
    } = req.query;

    // pagination
    const parsedIntPage = parseInt(page, 10);
    const pageNumber =
      Number.isInteger(parsedIntPage) && parsedIntPage > 0 ? parsedIntPage : 1;

    const parsedIntLimit = parseInt(limit, 10);
    const limitNumber =
      Number.isInteger(parsedIntLimit) &&
      parsedIntLimit > 1 &&
      parsedIntLimit < 100
        ? parsedIntLimit
        : 10;

    const offset = (pageNumber - 1) * limitNumber;

    // search & filtering
    const conditions = [];
    const values = [];

    // If search query exists, filter by product name OR brand name
    if (search) {
      values.push(`%${search}%`);
      const conditionIndex = values.length;

      conditions.push(`
            (
                p.name ILIKE $${conditionIndex}
                OR b.name ILIKE $${conditionIndex}
                OR pv.sku ILIKE $${conditionIndex}
            )
        `);
    }

    if (categoryName) {
      values.push(`%${categoryName}%`);
      conditions.push(`c.name ILIKE $${values.length}`);
    }

    const whereClause = conditions.length
      ? `WHERE ${conditions.join(" AND ")}`
      : "";

    // sorting
    const allowedSortColumns = {
      id: "pv.id",
      name: "p.name",
      price: "pv.price",
      stock: "pv.stock_quantity",
    };

    const sortColumn = allowedSortColumns[sort] || "pv.id";
    const sortOrder = order === "asc" ? "ASC" : "DESC";
    const parsedStringLimit = limitNumber.toString();
    const parsedStringOffset = offset.toString();

    // queries
    const productsQuery = `
        SELECT 
          p.name,
          p.description,
          pv.id,
          pv.sku,
          pv.price,
          pv.stock_quantity,
          pv.color,
          pv.material,
          pv.images,
          pv.attributes,
          c.name AS category_name,
          b.name AS brand_name
        FROM products AS p
        LEFT JOIN products_variants AS pv 
          ON pv.product_id = p.id
        LEFT JOIN categories AS c
          ON p.category_id = c.id
        LEFT JOIN brands AS b
          ON p.brand_id = b.id
        ${whereClause}
        ORDER BY ${sortColumn} ${sortOrder}
        LIMIT ${parsedStringLimit} OFFSET ${parsedStringOffset};
    `;

    const countProductsQuery = `
        SELECT COUNT(*) 
        FROM products AS p
        LEFT JOIN products_variants AS pv 
          ON pv.product_id = p.id
        LEFT JOIN categories AS c
          ON p.category_id = c.id
        LEFT JOIN brands AS b
          ON p.brand_id = b.id
        ${whereClause}
    `;

    const products = await pool.query(productsQuery, values);

    products.rows = products.rows.map((product) => ({
      ...product,
      price: Number(product.price),
    }));

    const countProducts = await pool.query(countProductsQuery, values);
    const totalItems = Number(countProducts.rows[0].count);

    res.status(200).json({
      success: true,
      data: products.rows,
      pagination: {
        page: Number(pageNumber),
        limit: Number(limitNumber),
        totalPages: Math.ceil(totalItems / limitNumber),
      },
      totalItems,
    });

    console.log("Products fetched", products);
  } catch (err) {
    console.log("Error in getProductsAdmin function", err);
    res.status(500).json({ success: false, message: err.message });
  }
};

// TODO: later: attributes and images validation
export const createProduct = async (req, res) => {
  var {
    name,
    description,
    brand_id,
    category_id,
    sku,
    price,
    stock_quantity,
    color,
    material,
    images,
    attributes,
  } = req.body;

  console.log("ATTR: ", attributes);

  // VALIDATION =========================================
  // required fields
  if (
    !name ||
    !description ||
    !brand_id ||
    !sku ||
    price === undefined ||
    price === null ||
    price < 0 ||
    stock_quantity === undefined ||
    stock_quantity === null ||
    stock_quantity < 0
  ) {
    return res.status(400).json({
      success: false,
      message: "Complete all required fields correctly.",
    });
  }

  // optional fields
  category_id = category_id ?? null;
  color = color ?? null;
  material = material ?? null;

  if (!images) {
    images = null;
  } else {
    // TODO: validation of images urls
  }

  if (!attributes) {
    attributes = null;
  } else {
    for (const [key, value] of Object.entries(attributes)) {
      console.log(`Attribute: ${key}, Value: ${value}`);
    }
    // TODO: validation of attributes based on attributes_definitions
  }

  // VALIDATION END =====================================

  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const newProduct = await client.query(
      `
        INSERT INTO products (name, description, brand_id, category_id)
        VALUES ($1,$2,$3,$4)
        RETURNING *;
    `,
      [name, description, brand_id, category_id],
    );

    const newProductId = newProduct.rows[0].id;

    console.log("Images:", images);
    console.log("Images type:", typeof images);
    console.log("Attributes:", attributes);
    console.log("Attributes type:", typeof attributes);

    console.log("Images JSON:", JSON.stringify(images));
    console.log("Attributes JSON:", JSON.stringify(attributes));

    const newVariant = await client.query(
      `
        INSERT INTO products_variants
            (product_id, sku, price, stock_quantity, color, material, images, attributes)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
        RETURNING *;
    `,
      [
        newProductId,
        sku,
        price,
        stock_quantity,
        color,
        material,
        images,
        attributes,
      ],
    );

    await client.query("COMMIT");
    console.log("New product created", newProduct);

    res.status(201).json({
      success: true,
      product: newProduct.rows[0],
      variant: newVariant.rows[0],
    });
  } catch (err) {
    await client.query("ROLLBACK");

    console.log("Error in createProduct function: ", err);

    res.status(500).json({ success: false, message: err.message });
  } finally {
    client.release();
  }
};

// PATCH
export const updateProduct = async (req, res) => {
  try {
    let { id } = req.params;
    id = Number(id);

    const allowedFields = ["name", "description", "brand_id", "category_id"];

    // create query string ========

    const fieldsToUpdate = [];
    const values = [];

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        values.push(req.body[field]);
        fieldsToUpdate.push(`${field} = $${values.length}`);
      }
    }

    if (fieldsToUpdate.length === 0) {
      return res.status(400).json({
        message: "No fields provided for update",
      });
    }

    const query = `
            UPDATE products
            SET ${fieldsToUpdate.join(", ")}
            WHERE id = ${id}
            RETURNING *;
    `;

    const updatedProduct = await pool.query(query, values);

    if (updatedProduct.rows.length === 0) {
      return res.status(404).json({
        message: "Product not found in products",
      });
    }

    res.status(200).json({
      success: true,
      product: updatedProduct.rows[0],
    });

    console.log("Product updated", [updatedProduct]);
  } catch (err) {
    console.log("Error in updateProductPart function: ", err);

    res
      .status(500)
      .json({ success: false, message: "Error updating product." });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    let { id } = req.params;
    id = Number(id);

    const query = `
            DELETE FROM products
            WHERE id = ${id} 
            RETURNING *;
        `;

    const deletedProduct = await pool.query(query);

    if (deletedProduct.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).json({
      success: true,
      data: deletedProduct.rows[0],
    });
  } catch (err) {
    console.log("Error in deleteProduct function: ", err);

    res
      .status(500)
      .json({ success: false, message: "Error deleting product." });
  }
};
