// plain fetch wrapper — kept separate from Products.jsx so useQuery's
// queryFn only ever needs a function reference, no inline logic
export async function fetchProducts(search, category, sort) {
  let baseUrl = "http://localhost:3000/api/products/";
  const conditions = [];

  if (search) {
    conditions.push(`search=${search}`);
  }

  if (category) {
    conditions.push(`category=${category}`);
  }

  if (sort) {
    conditions.push(`sort=${sort}`);
  }

  if (conditions) {
    baseUrl += "?" + conditions.join("&");
  }

  const response = await fetch(baseUrl);

  if (!response.ok) {
    throw new Error("failed to load data.");
  }

  return response.json();
}
