import { pool } from "../db/dbConfig.js";

// TODO:* inside
export const getProductVariant = async (req, res) => {
  // TODO: to additionaly get whole product from product table with all color variants?

  try {
    // product_variant id
    let { id } = req.params;
    id = Number(id);

    const product = await pool.query(`
        SELECT 
          p.name,
          p.description,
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
        WHERE pv.id = ${id}
        ORDER BY pv.id DESC;
    `);

    console.log("Fetched product", product.rows);
    res.status(200).json({ success: true, data: product.rows });
  } catch (err) {
    console.log("Error in getProduct function", err);
    res.status(500).json({ success: false, message: err.message });
  }
};

// export const createNewProductVariant = async (req, res) => {}; // *dodatkowo

// PATCH
export const updateProductVariant = async (req, res) => {
  try {
    let { id } = req.params;
    id = Number(id);

    const allowedFields = [
      "product_id",
      "sku",
      "price",
      "stock_quantity",
      "color",
      "material",
      "images",
      "attributes",
    ];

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
            UPDATE products_variants
            SET ${fieldsToUpdate.join(", ")}
            WHERE id = ${id}
            RETURNING *;
        `;

    // UPDATE =====================

    const updatedVariant = await pool.query(query, values);

    if (updatedVariant.rows.length === 0) {
      return res.status(404).json({
        message: "Product not found in products_variants",
      });
    }

    console.log("Product variant updated", [updatedVariant]);

    res.status(200).json({
      success: true,
      variant: updatedVariant.rows[0],
    });
  } catch (err) {
    console.log("Error in updateProductVariant function: ", err);

    res
      .status(500)
      .json({ success: false, message: "Error updating product variant." });
  }
};

export const deleteProductVariant = async (req, res) => {
  try {
    let { id } = req.params;
    id = Number(id);

    const query = `
            DELETE FROM products_variants
            WHERE id = ${id} 
            RETURNING *;
        `;

    const deletedVariant = await pool.query(query);

    if (deletedVariant.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).json({
      success: true,
      data: deletedVariant.rows[0],
    });
  } catch (err) {
    console.log("Error in deleteProductVariant function: ", err);

    res
      .status(500)
      .json({ success: false, message: "Error deleting product variant." });
  }
};
