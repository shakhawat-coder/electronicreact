import React, { useState, useMemo } from "react";
import { useSelector } from "react-redux";
import useCalculateDiscount from "../../hooks/useCalculateDiscount";

const TrackOrder = () => {
  const [selectedId, setSelectedId] = useState("");
  const orders = useSelector((state) => state.orders.orders);

  const selectedOrder = useMemo(() => {
    if (!selectedId) return null;
    return (
      orders.find((order) => String(order.id) === String(selectedId)) || null
    );
  }, [orders, selectedId]);
  return (
    <>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl text-center font-semibold mb-6">
          Track Your Orders
        </h1>
        <form action="" className=" flex justify-center">
          <div className="flex justify-center mb-6">
            {orders.length > 0 ? (
              <div className="flex">
                <select
                  value={selectedId}
                  onChange={(e) => setSelectedId(e.target.value)}
                  className="border border-gray-300 px-4 py-2 rounded-l-md"
                >
                  <option value="">Select Order</option>
                  {orders.map((order) => (
                    <option key={order.id} value={order.id}>
                      Order #{order.id}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => setSelectedId("")}
                  className="bg-gray-100 border border-gray-300 px-4 py-2 rounded-r-md ml-2 hover:bg-gray-200"
                >
                  Clear
                </button>
              </div>
            ) : (
              <p>No orders found.</p>
            )}
          </div>
        </form>
        <div className="">
          {selectedOrder ? (
            <div className="max-w-3xl mx-auto bg-white shadow rounded p-6">
              <h2 className="text-xl font-semibold mb-4">
                Order #{selectedOrder.id}
              </h2>
              <p className="text-sm text-gray-600 mb-4">
                Placed: {new Date(selectedOrder.createdAt).toLocaleString()}
              </p>
              <div className="flex justify-between border-b pb-2 mb-4">
                <div className="mb-4">
                  <h3 className="font-semibold">Customer</h3>
                  <p>
                    Name:
                    {selectedOrder.userData?.fullName ||
                      selectedOrder.userData?.name}
                  </p>
                  <p className="text-sm text-gray-600">
                    Email: {selectedOrder.userData?.email}
                  </p>
                  <p className="text-sm text-gray-600">
                    Phone: {selectedOrder.userData?.phone}
                  </p>
                </div>
                <div className="mb-4">
                  <h3 className="font-semibold">Shipping Address</h3>
                  <p>
                    {selectedOrder.userData?.streetAddress},{" "}
                    {selectedOrder.userData?.townCity}
                  </p>
                  <p className="text-sm text-gray-600">
                    {selectedOrder.userData?.country} -{" "}
                    {selectedOrder.userData?.postcode}
                  </p>
                </div>
              </div>

              <div className="mb-4">
                <h3 className="font-semibold">Items</h3>
                <div className="space-y-3">
                  {selectedOrder.items.map((item) => (
                    <div
                      key={item.id}
                      className="flex justify-between items-center"
                    >
                      <div>
                        <p className="font-medium">{item.title || item.name}</p>
                        <p className="text-sm text-gray-600">
                          Qty: {item.quantity || item.qty || item.units}
                        </p>
                      </div>
                      <div className="font-medium">
                        $
                        {(
                          useCalculateDiscount(
                            item.price,
                            item.discountPercentage,
                          ) * item.quantity
                        ).toFixed(2)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t pt-4">
                <div className="flex justify-between mb-2">
                  <span>Subtotal</span>
                  <span>${(selectedOrder.totalAmount || 0).toFixed(2)}</span>
                </div>
                <div className="flex justify-between mb-2">
                  <span>Shipping</span>
                  <span>$0.00</span>
                </div>
                <div className="flex justify-between font-semibold text-lg">
                  <span>Total</span>
                  <span>${(selectedOrder.totalAmount || 0).toFixed(2)}</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center text-gray-600">
              Select an order above to view details.
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default TrackOrder;
