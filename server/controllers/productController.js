import { pool } from "../db/pool.js";

// Controllers decide what to do

const allowedFields = [
  "name",
  "category",
  "image",
  "processor",
  "gpu",
  "memory",
  "storage",
  "price",
];

function buildSortSubQuery(sort) {
  let orderBy = "";
  if (sort === "price-asc") {
    orderBy = "ORDER BY price ASC";
  } else if (sort === "price-desc") {
    orderBy = "ORDER BY price DESC";
  } else if (sort) {
    return null;
  }
  return orderBy;
}

function validatePageAndLimit(page, limit) {
  //req.query gets page and limit as strings so convert them to number first
  let pageNo = Number(page);
  let limitVal = Number(limit);

  pageNo = Number.isInteger(pageNo) ? pageNo : -1;
  limitVal = Number.isInteger(limitVal) ? limitVal : -1;

  if (pageNo < 1 || limitVal <= 0) {
    return null;
  }
  return { normalizedPage: pageNo, normalizedLimit: limitVal };
}

// get all products and return them as JSON
export async function getProducts(req, res) {
  const { search, category, sort, page, limit } = req.query;

  const conditions = [];
  let paginationConditions = "";
  const values = [];
  let orderBy = "";

  // base query
  let sql = "SELECT * FROM products";

  try {
    // search filter
    if (search) {
      const placeholder = values.length + 1;
      conditions.push(`name ILIKE $${placeholder}`);
      values.push(`%${search}%`);
    }

    // category filter
    if (category) {
      const placeholder = values.length + 1;
      conditions.push(`category = $${placeholder}`);
      values.push(category);
    }

    // sort filter
    const sortQuery = buildSortSubQuery(sort);
    if (!sortQuery) {
      return res.status(400).json({ error: "Invalid sort option" });
    }

    orderBy = sortQuery;

    if (page && limit) {
      const pagination = validatePageAndLimit(page, limit);
      if (!pagination) {
        return res.status(400).json({ error: "Invalid page and/or limit." });
      }

      const { normalizedPage, normalizedLimit } = pagination;

      const offset = (normalizedPage - 1) * normalizedLimit;
      let placeholder = values.length + 1;
      paginationConditions += `LIMIT $${placeholder}`;
      values.push(normalizedLimit);

      placeholder = values.length + 1;
      paginationConditions += ` OFFSET $${placeholder}`;
      values.push(offset);
    }

    if (conditions.length > 0) {
      sql += " WHERE " + conditions.join(" AND ");
    }

    if (orderBy) {
      sql += " " + orderBy;
    }

    if (paginationConditions) {
      sql += " " + paginationConditions;
    }

    const result = await pool.query(sql, values);
    return res.json(result.rows);
  } catch (error) {
    console.error("Error fetching products:", error);
    res.status(500).json({ error: "Failed to fetch products." });
  }
}

// get a single product by ID and return it as JSON
export async function findOne(req, res) {
  try {
    const { id } = req.params;
    // keep sql separate from the code to avoid sql injection
    const result = await pool.query("SELECT * FROM products WHERE id = $1", [
      id,
    ]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Product not found." });
    }
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch product." });
  }
}

// POST call to create a new product
export async function createProduct(req, res) {
  try {
    const {
      id,
      name,
      category,
      image,
      processor,
      gpu,
      memory,
      storage,
      price,
    } = req.body;

    // field validation
    if (
      !id ||
      !name ||
      !category ||
      !image ||
      !processor ||
      !gpu ||
      !memory ||
      !storage ||
      !price
    ) {
      // 400 - BAD request
      return res.status(400).json({ error: "All fields are required." });
    }

    if (typeof price !== "number" || price <= 0) {
      return res
        .status(400)
        .json({ error: "Price must be a positive number." });
    }

    const sql =
      "INSERT INTO products (id, name, category, image, processor, gpu, memory, storage, price) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *";

    const result = await pool.query(sql, [
      id,
      name,
      category,
      image,
      processor,
      gpu,
      memory,
      storage,
      price,
    ]);
    res.status(201).json(result.rows[0]); // return the newly created product
  } catch (error) {
    if (error.code === "23505") {
      // primary key violation error code for PostgreSQL
      return res
        .status(409)
        .json({ error: "Product with this ID already exists." });
    }

    return res.status(500).json({ error: "Failed to create product." });
  }
}

// guards against a PATCH body writing to a column that isn't a real
// product field (e.g. trying to overwrite "id")
function hasInvalidField(fieldsToBeUpdated) {
  const hasInvalidField = fieldsToBeUpdated.some(
    (field) => !allowedFields.includes(field),
  );

  return hasInvalidField;
}

// PATCH call to update a resource
export async function updateProduct(req, res) {
  try {
    /*the sql will be:
  UPDATE products
  SET field1 = $1, field2 = $2
  WHERE id = $3 */

    const productID = req.params.id;

    const updates = req.body;

    /* updates = { 
    price: 29000,
    memory: "2TB"
  } */
    const fieldsToBeUpdated = Object.keys(updates);
    /* fieldsToBeUpdated = ["price", "memory"] */

    if (fieldsToBeUpdated.length === 0) {
      return res.status(400).json({ error: "No fields provided for update." });
    }

    if (hasInvalidField(fieldsToBeUpdated)) {
      return res.status(400).json({
        error: "One or more fields cannot be updated.",
      });
    }

    if (
      (fieldsToBeUpdated.includes("price") &&
        typeof updates.price !== "number") ||
      updates.price <= 0
    ) {
      return res
        .status(400)
        .json({ error: "Price must be a positive number." });
    }

    // we want to build the SET part of the SQL query dynamically based on the fields provided in the request body
    const setClause = fieldsToBeUpdated
      .map((field, index) => `"${field}" = $${index + 1}`)
      .join(", "); // convert the array into a string

    /* setClause = "price" = $1, "memory" = $2 */

    const queryValues = Object.values(updates);
    /* queryValues = [29000, "2TB"] */

    queryValues.push(productID); // add the product ID as the last parameter for the WHERE clause
    /* queryValues = [29000, "2TB", "srv-001"] */
    const idPlaceholder = `$${queryValues.length}`; // this will be the placeholder for the product ID in the WHERE clause

    const sql = `UPDATE products
  SET ${setClause}
  WHERE id = ${idPlaceholder}
  RETURNING *;`;
    const result = await pool.query(sql, queryValues);

    if (result.rowCount === 0) {
      return res
        .status(404)
        .json({ error: "Product with given product ID not found" });
    }

    res.status(200).json(result.rows[0]);
  } catch (error) {
    return res.status(500).json({ error: "Failed to update product" });
  }
}

export async function deleteProduct(req, res) {
  try {
    const { id } = req.params;

    /* sql = DELETE FROM products 
  WHERE id = $1 
  RETURNING *
   */
    const sql = `DELETE FROM products WHERE id = $1 RETURNING *`;
    const result = await pool.query(sql, [id]);

    if (result.rows.length === 0) {
      return res
        .status(404)
        .json({ error: `Could not find product with given product ID ${id}` });
    }
    res.status(200).json(result.rows[0]); // shows the deleted product
  } catch (error) {
    return res.status(500).json({ error: "Failed to delete product" });
  }
}
