import { useState } from 'react';
import { BASE_URL } from '../api';

export default function CustomerPage() {
  const [customerId, setCustomerId] = useState('');
  const [customer, setCustomer] = useState(null);
  const [error, setError] = useState('');

  // S4.3 Load customer
  async function loadCustomer() {
    if (!customerId) return;

    try {
      setError('');

      const response = await fetch(
        `${BASE_URL}/customers/${customerId}`
      );

      const data = await response.json();

      if (!response.ok) {
        setCustomer(null);
        setError(data.error || 'Customer not found');
        return;
      }

      setCustomer(data);

    } catch (err) {
      setCustomer(null);
      setError('Unable to connect to the server.');
    }
  }


  // S4.5 Cancel order
  async function cancelOrder(orderId) {
    try {
      setError('');

      const response = await fetch(
        `${BASE_URL}/orders/${orderId}/cancel`,
        {
          method: 'PUT',
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Cancel failed');
        return;
      }

      // reload customer after cancel
      loadCustomer();

    } catch (err) {
      setError('Unable to connect to the server.');
    }
  }


  function statusStyle(status) {
    if (status === 'PENDING') {
      return 'bg-yellow-100 text-yellow-800';
    }

    if (status === 'PAID') {
      return 'bg-green-100 text-green-800';
    }

    if (status === 'CANCELLED') {
      return 'bg-gray-200 text-gray-700';
    }

    return '';
  }


  return (
    <section>

      <h2 className="mb-4 text-lg font-semibold text-slate-800">
        Customer Lookup
      </h2>


      {/* Input */}
      <div className="mb-4 flex gap-2">

        <input
          type="number"
          placeholder="Customer ID"
          value={customerId}
          onChange={(e) => setCustomerId(e.target.value)}
          className="rounded border px-3 py-2"
        />


        <button
          onClick={loadCustomer}
          className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          Load
        </button>

      </div>


      {/* Error */}
      {error && (
        <div className="mb-4 rounded border border-red-400 bg-red-100 p-3 text-red-700">
          {error}
        </div>
      )}



      {/* Show only after fetch */}
      {customer && (

        <>

          {/* Customer Card */}
          <div className="mb-6 rounded-lg border p-5 shadow">

            <h3 className="mb-3 text-xl font-bold">
              {customer.name}
            </h3>

            <p>
              <b>Email:</b> {customer.email}
            </p>

            <p>
              <b>Phone:</b> {customer.phone}
            </p>

          </div>



          {/* Orders */}
          <h3 className="mb-3 text-lg font-semibold">
            Orders
          </h3>


          <table className="w-full border-collapse border">

            <thead className="bg-gray-100">

              <tr>
                <th className="border p-2">
                  Product
                </th>

                <th className="border p-2">
                  Quantity
                </th>

                <th className="border p-2">
                  Total Price
                </th>

                <th className="border p-2">
                  Status
                </th>

                <th className="border p-2">
                  Action
                </th>

              </tr>

            </thead>



            <tbody>

              {customer.orders.map((order) => (

                <tr key={order.id}>

                  <td className="border p-2">
                    {order.product.name}
                  </td>


                  <td className="border p-2 text-center">
                    {order.quantity}
                  </td>


                  <td className="border p-2 text-center">
                    ${order.totalPrice}
                  </td>


                  <td className="border p-2 text-center">

                    <span
                      className={`rounded px-2 py-1 text-sm ${statusStyle(order.status)}`}
                    >
                      {order.status}
                    </span>

                  </td>


                  <td className="border p-2 text-center">

                    {order.status === 'PENDING' ? (

                      <button
                        onClick={() => cancelOrder(order.id)}
                        className="rounded bg-red-500 px-3 py-1 text-white hover:bg-red-600"
                      >
                        Cancel
                      </button>

                    ) : (
                      '-'
                    )}

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </>

      )}

    </section>
  );
}