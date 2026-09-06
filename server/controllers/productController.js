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

const SORT_OPTIONS = {
  "price-asc": "ORDER BY price ASC",
  "price-desc": "ORDER BY price DESC",
};

function buildSearchCategoryFilters(search, category) {
  const conditions = [];
  const values = [];

  // search filter
  if (search) {
    values.push(`%${search}%`);
    conditions.push(`name ILIKE $${values.length}`);
  }

  // category filter
  if (category) {
    values.push(category);
    conditions.push(`category = $${values.length}`);
  }

  const whereClause = conditions.length
    ? `WHERE ${conditions.join(" AND ")}`
    : "";
  return { whereClause, values };
}

function buildProductsQuery({ search, category, sort, pageNo, limitVal }) {
  const { whereClause, values } = buildSearchCategoryFilters(search, category);

  const orderBy = SORT_OPTIONS[sort] ?? "";
  const offset = (pageNo - 1) * limitVal;
  values.push(limitVal);
  let limitClause = `LIMIT $${values.length}`;

  values.push(offset);
  limitClause += ` OFFSET $${values.length}`;

  const sql = ["SELECT * FROM products", whereClause, orderBy, limitClause]
    .filter(Boolean) // removes all falsy values
    .join(" "); // sepaarte each item with a space

  return { sql, values };
}

function buildCountQuery({ search, category }) {
  const { whereClause, values } = buildSearchCategoryFilters(search, category);
  const sql = ["SELECT COUNT(*) FROM products", whereClause]
    .filter(Boolean)
    .join(" ");
  return { sql, values };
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

  if (sort && !SORT_OPTIONS[sort]) {
    return res.status(400).json({ error: "Invalid sort options. " });
  }

  const pagination = validatePageAndLimit(page ?? 1, limit ?? 6);
  if (!pagination) {
    return res.status(400).json({ error: "Invalid page and/or limit." });
  }

  const { normalizedPage, normalizedLimit } = pagination;

  // products query
  const productsql = buildProductsQuery({
    search,
    category,
    sort,
    pageNo: normalizedPage,
    limitVal: normalizedLimit,
  });

  const countSql = buildCountQuery({ search, category });

  try {
    const [result, countResult] = await Promise.all([
      pool.query(productsql.sql, productsql.values),
      pool.query(countSql.sql, countSql.values),
    ]);

    const totalProducts = Number(countResult.rows[0].count);
    const totalPages = Math.ceil(totalProducts / normalizedLimit);

    return res.json({
      data: result.rows,
      paginationMetaData: {
        page: normalizedPage,
        limit: normalizedLimit,
        totalProducts,
        totalPages,
      },
    });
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
