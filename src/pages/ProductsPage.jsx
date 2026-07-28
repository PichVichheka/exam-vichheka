// ────────────────────────────────────────────────────────────────
// PRODUCTS PAGE
//
// S3.1 (15 pts) — Static markup with TailwindCSS, using SAMPLE_PRODUCTS:
//   • a search input styled with Tailwind (full width, border, focus state)
//   • a table: styled header row, borders or zebra rows, one row per
//     product with id, name, price (show it as "$8"), and a stock badge
//   • badge — green when stock > 0 (e.g. "20 in stock"), red when stock
//     is 0 (e.g. "Out of stock")
//
// S4.1 (10 pts) — Load the real products from GET /products when the page
//   mounts (useEffect + fetch). Show "Loading…" while the request runs.
//   Replace SAMPLE_PRODUCTS with the fetched data.
//
// S4.2 (10 pts) — Make the search input work: typing (or submitting)
//   refetches with GET /products?search=<text> so the table only shows
//   matching names.
// ────────────────────────────────────────────────────────────────

import { useEffect, useState } from "react";
import { BASE_URL } from "../api";

// Use this sample data to build the static markup for S3.1.
// In S4.1 you will replace it with data from the API.
const SAMPLE_PRODUCTS = [
  { id: 1, name: "Sample Product One", price: 8, stock: 20 },
  { id: 2, name: "Sample Product Two", price: 3, stock: 0 },
  { id: 3, name: "book one ", price: 4, stock: 2 },
];

export default function ProductsPage() {
  // TODO S3.1 — build the static page (search input + table)
  // TODO S4.1 — load real products from the API
  // TODO S4.2 — wire the search input to ?search=

  const [products, setProducts] = useState(SAMPLE_PRODUCTS);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  const loadProducts = async (keyword = "") => {
    try {
      setLoading(true);

      let url = `${BASE_URL}/products`;

      if (keyword.trim() !== "") {
        url += `?search=${encodeURIComponent(keyword)}`;
      }

      const response = await fetch(url);
      const data = await response.json();

      setProducts(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      loadProducts(search);
    }, 300);

    return () => clearTimeout(timer);
  }, [search]);

  return (
    <section>
      <h2 className="mb-4 text-lg font-semibold text-slate-800">
        Products
      </h2>

      <input
        type="text"
        placeholder="Search product..."
        className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {loading ? (
        <p className="text-gray-500">Loading...</p>
      ) : (
        <table className="w-full border border-gray-300">
          <thead className="bg-slate-800 text-white">
            <tr>
              <th className="border p-2">ID</th>
              <th className="border p-2">Name</th>
              <th className="border p-2">Price</th>
              <th className="border p-2">Stock</th>
            </tr>
          </thead>

          <tbody>
            {products.map((product, index) => (
              <tr
                key={product.id}
                className={index % 2 === 0 ? "bg-gray-50" : "bg-white"}
              >
                <td className="border p-2">{product.id}</td>

                <td className="border p-2">{product.name}</td>

                <td className="border p-2">${product.price}</td>

                <td className="border p-2">
                  {product.stock > 0 ? (
                    <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm">
                      {product.stock} in stock
                    </span>
                  ) : (
                    <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm">
                      Out of stock
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}