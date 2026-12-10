import { pool } from "../../db/index.js";

// FOR USER  ============================================================================================================
export const getProducts = async (req, res) => {
  try {
    const products = await pool.query(`
        SELECT 
          p.name,
          p.category_id,
          pv.id,
          pv.price,
          pv.color,
          pv.images
        FROM products AS p
        LEFT JOIN products_variants AS pv 
          ON pv.product_id = p.id
        ORDER BY pv.id DESC;
    `);

    console.log("Fetched products", products);
    res.status(200).json({ success: true, data: products });
  } catch (err) {
    console.log("Error in getProducts function", err);
    res.status(500).json({ success: false, message: err.message });
  }
};
