// plain fetch wrapper — kept separate from Products.jsx so useQuery's
// queryFn only ever needs a function reference, no inline logic
export async function fetchProducts(search, category) {
  let url = "http://localhost:3000/api/products/";
  url =
    search && category
      ? url + `?search=${search}&category=${category}`
      : search
        ? url + `?search=${search}`
        : category
          ? url + `?category=${category}`
          : url;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("failed to load data.");
  }

  return response.json();
}
