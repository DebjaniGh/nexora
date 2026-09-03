// CRUD helpers for a single product; every function throws on a non-2xx
// response so React Query's `error` state picks it up automatically
export async function fetchProduct(id) {
  const url = `http://localhost:3000/api/products/${id}`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("failed to load product details");
  }

  return response.json();
}

export async function createProduct(newProduct) {
  const url = "http://localhost:3000/api/products/";
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newProduct),
  });

  if (!response.ok) {
    throw new Error("failed to create new product");
  }

  return response.json();
}

export async function updateProduct(id, updatedData) {
  const url = `http://localhost:3000/api/products/${id}`;
  const response = await fetch(url, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updatedData),
  });
  if (!response.ok) {
    throw new Error("failed to create new product");
  }

  return response.json();
}

export async function deleteProduct(id) {
  const url = `http://localhost:3000/api/products/${id}`;
  const response = await fetch(url, {
    method: "DELETE",
  });
  if (!response.ok) {
    throw new Error("failed to create new product");
  }

  return response.json();
}
