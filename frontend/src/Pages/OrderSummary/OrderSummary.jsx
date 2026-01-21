
import React from 'react'
import { useSelector } from 'react-redux'
import useCalculateDiscount from '../../hooks/useCalculateDiscount';

const OrderSummary = () => {
  const orders = useSelector((state) => state.orders.orders);
  const lastOrder = orders[orders.length - 1];

  console.log(lastOrder);

  if (!lastOrder) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-center">
          <h2 className="text-2xl font-semibold mb-4">No orders found</h2>
          <p>Looks like you haven't placed any orders yet.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white shadow-lg rounded-lg p-6">
        <h2 className="text-2xl font-semibold mb-6">Order Summary</h2>

        {/* Order ID and Date */}
        <div className="mb-6">
          <p className="text-gray-600">Order ID: #{lastOrder.id}</p>
          <p className="text-gray-600">Date: {new Date(lastOrder.createdAt).toLocaleString()}</p>
        </div>

        {/* Customer Details */}
        <div className="mb-6">
          <h3 className="text-xl font-semibold mb-3">Customer Details</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p><strong>Name:</strong> {lastOrder.userData.fullName}</p>
              <p><strong>Email:</strong> {lastOrder.userData.email}</p>
              <p><strong>Phone:</strong> {lastOrder.userData.phone}</p>
            </div>
            <div>
              <p><strong>Address:</strong></p>
              <p>{lastOrder.userData.streetAddress}</p>
              <p>{lastOrder.userData.townCity}, {lastOrder.userData.postcode}</p>
              <p>{lastOrder.userData.country}</p>
            </div>
          </div>
        </div>

        {/* Order Items */}
        <div className="mb-6">
          <h3 className="text-xl font-semibold mb-3">Order Items</h3>
          <div className="space-y-4">
            {lastOrder.items.map((item) => (
              <div key={item.id} className="flex justify-between border-b pb-2">
                <div>
                  <p className="font-medium">{item.title}</p>
                  <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
                </div>
                <p className="font-medium">$
                  {(
                    useCalculateDiscount(
                      item.price,
                      item.discountPercentage
                    ) * item.quantity
                  ).toFixed(2)}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Order Summary */}
        <div className=" pt-4">
          <div className="flex justify-between mb-2">
            <span>Subtotal</span>
            <span>${lastOrder.totalAmount.toFixed(2)}</span>
          </div>
          <div className="flex justify-between mb-2">
            <span>Shipping</span>
            <span>$0.00</span>
          </div>
          <div className="flex justify-between font-semibold text-lg">
            <span>Total</span>
            <span>${lastOrder.totalAmount.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default OrderSummary