import React from 'react';

const OrderBill = ({ order, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-8 rounded-lg w-full max-w-md mx-4">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Order Confirmation</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            ✕
          </button>
        </div>

        <div className="space-y-6">
          {/* Order ID and Date */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <div className="flex justify-between text-sm">
              <span className="font-semibold">Order ID:</span>
              <span>{order.orderId}</span>
            </div>
            <div className="flex justify-between text-sm mt-2">
              <span className="font-semibold">Order Date:</span>
              <span>{new Date(order.orderDate).toLocaleString()}</span>
            </div>
          </div>

          {/* Customer Details */}
          <div>
            <h3 className="font-semibold mb-2">Customer Details</h3>
            <div className="space-y-1 text-sm">
              <p><span className="font-medium">Name:</span> {order.name}</p>
              <p><span className="font-medium">Phone:</span> {order.phone}</p>
              <p><span className="font-medium">Email:</span> {order.email}</p>
            </div>
          </div>

          {/* Delivery Address */}
          <div>
            <h3 className="font-semibold mb-2">Delivery Address</h3>
            <div className="space-y-1 text-sm">
              <p>{order.address}</p>
              <p>{order.city} - {order.pincode}</p>
              {order.deliveryInstructions && (
                <p className="text-gray-600">
                  <span className="font-medium">Instructions:</span> {order.deliveryInstructions}
                </p>
              )}
            </div>
          </div>

          {/* Order Items */}
          <div>
            <h3 className="font-semibold mb-2">Order Items</h3>
            <div className="space-y-2">
              {order.items.map((item, index) => (
                <div key={index} className="flex justify-between text-sm">
                  <span>{item.title}</span>
                  <span>₹{item.price}</span>
                </div>
              ))}
              <div className="border-t pt-2 mt-2">
                <div className="flex justify-between font-bold">
                  <span>Total Amount:</span>
                  <span>₹{order.total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div>
            <h3 className="font-semibold mb-2">Payment Method</h3>
            <p className="text-sm">
              {order.paymentMethod === 'COD' ? 'Cash on Delivery' : 'Online Payment'}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end space-x-4 pt-4">
            <button
              onClick={onClose}
              className="px-4 py-2 text-gray-600 hover:text-gray-800"
            >
              Close
            </button>
            <button
              onClick={() => window.print()}
              className="px-6 py-2 bg-red-800 text-white rounded-lg hover:bg-red-700"
            >
              Print Bill
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderBill; 