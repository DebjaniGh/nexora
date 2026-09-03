// plain fetch wrapper — kept separate from Products.jsx so useQuery's
// queryFn only ever needs a function reference, no inline logic
export async function fetchProducts(search) {
  let url = "http://localhost:3000/api/products/";
  url = search ? url + `?search=${search}` : url;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("failed to load data.");
  }

  return response.json();
}
