// ────────────────────────────────────────────────────────────────
// ORDER PAGE
//
// S3.2 (15 pts) — Static form markup with TailwindCSS:
//   • labeled customer-id input (number)
//   • labeled product <select> (use the two SAMPLE_PRODUCTS as options
//     for now)
//   • labeled quantity input (number)
//   • a submit button with a hover state
//   • a green success box and a red error box (hardcode both visible
//     for S3.2 — you will show/hide them in S4.4)
//
// S4.4 (15 pts) — Make it dynamic:
//   • fill the select with real products from GET /products (name + price +
//     how many are in stock)
//   • on submit: POST /orders with { customerId, productId, quantity }
//     (numbers!)
//   • success → show a success message in the green box, clear the form
//   • failure (400 / 404 / 409) → show the API's error message in the
//     red box
//   • only one of the two boxes is visible at a time
// ────────────────────────────────────────────────────────────────
import { BASE_URL } from '../api';

// Use this sample data for the select options in S3.2.
// In S4.4 you will replace it with data from the API.
const SAMPLE_PRODUCTS = [
  { id: 1, name: 'Sample Product One', price: 8, stock: 20 },
  { id: 2, name: 'Sample Product Two', price: 3, stock: 0 },
];

export default function OrderPage() {
  // TODO S3.2 — build the static form (inputs + button + boxes)
  // TODO S4.4 — wire the form to the API
  return (
    <section>
      <h2 className="mb-4 text-lg font-semibold text-slate-800">Place an order</h2>
      <p className="text-sm text-slate-500">TODO: build the Order form here.</p>
    </section>
  );
}
