import React, { useContext, useState } from 'react';
import { CartContext } from '../context/CartContext';
import { ShoppingCart, X, Trash2, Plus, Minus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Cart() {
  const { cartItems, removeFromCart, updateQuantity, clearCart, cartTotal, user } = useContext(CartContext);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutStatus, setCheckoutStatus] = useState(null);
  const navigate = useNavigate();

  const handleCheckout = async () => {
    if (!user) {
      alert('Please login first');
      navigate('/login');
      return;
    }

    if (cartItems.length === 0) {
      alert('Your cart is empty');
      return;
    }

    setIsCheckingOut(true);

    try {
      const orderPromises = cartItems.map((item) =>
        fetch(`${import.meta.env.VITE_API_URL}orders/create_order/`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('token')}`,
          },
          body: JSON.stringify({
            event_id: item.id,
            quantity: item.quantity,
          }),
        })
      );

      const responses = await Promise.all(orderPromises);
      const allSuccessful = responses.every((r) => r.ok);

      if (allSuccessful) {
        setCheckoutStatus('success');
        clearCart();
        setTimeout(() => {
          navigate('/ticket');
        }, 2000);
      } else {
        setCheckoutStatus('error');
      }
    } catch (err) {
      console.error('Checkout error:', err);
      setCheckoutStatus('error');
    } finally {
      setIsCheckingOut(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <ShoppingCart className="text-blue-600" size={32} />
            <h1 className="text-4xl font-bold text-gray-800">Shopping Cart</h1>
          </div>
          <p className="text-gray-600">{cartItems.length} item(s) in cart</p>
        </div>

        {checkoutStatus === 'success' && (
          <div className="mb-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg">
            ✓ Orders placed successfully! Redirecting...
          </div>
        )}

        {checkoutStatus === 'error' && (
          <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
            ✗ Checkout failed. Please try again.
          </div>
        )}

        {cartItems.length === 0 ? (
          <div className="text-center py-12">
            <ShoppingCart size={64} className="mx-auto text-gray-400 mb-4" />
            <h2 className="text-2xl font-bold text-gray-600 mb-2">Cart is Empty</h2>
            <p className="text-gray-500 mb-6">Add some tickets to get started!</p>
            <button
              onClick={() => navigate('/ticket')}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
            >
              Browse Tickets
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item) => (
                <div key={item.id} className="bg-white rounded-lg shadow-md p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-800">{item.title}</h3>
                      <p className="text-gray-600">{item.category}</p>
                      <p className="text-sm text-gray-500">📅 {item.date} at {item.time}</p>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-600 hover:bg-red-50 p-2 rounded"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>

                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="bg-gray-200 text-gray-700 p-2 rounded hover:bg-gray-300"
                      >
                        <Minus size={16} />
                      </button>
                      <span className="font-bold text-lg w-8 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="bg-gray-200 text-gray-700 p-2 rounded hover:bg-gray-300"
                      >
                        <Plus size={16} />
                      </button>
                    </div>

                    <div className="text-right">
                      <p className="text-sm text-gray-600">
                        ${item.price} each
                      </p>
                      <p className="text-lg font-bold text-blue-600">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="bg-white rounded-lg shadow-lg p-6 h-fit sticky top-4">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Order Summary</h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Fees</span>
                  <span>$0.00</span>
                </div>
                <div className="border-t border-gray-200 pt-4 flex justify-between">
                  <span className="font-bold text-lg">Total</span>
                  <span className="font-bold text-2xl text-blue-600">
                    ${cartTotal.toFixed(2)}
                  </span>
                </div>
              </div>

              <button
                onClick={handleCheckout}
                disabled={isCheckingOut || cartItems.length === 0}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold py-3 rounded-lg hover:shadow-lg transform hover:scale-105 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed mb-3"
              >
                {isCheckingOut ? 'Processing...' : 'Complete Purchase'}
              </button>

              <button
                onClick={() => navigate('/ticket')}
                className="w-full bg-gray-200 text-gray-800 font-bold py-2 rounded-lg hover:bg-gray-300 transition"
              >
                Continue Shopping
              </button>

              {cartItems.length > 0 && (
                <button
                  onClick={clearCart}
                  className="w-full mt-3 text-red-600 text-sm hover:underline"
                >
                  Clear Cart
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
