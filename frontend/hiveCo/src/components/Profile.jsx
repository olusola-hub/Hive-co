import React, { useState, useContext, useEffect } from 'react';
import { CartContext } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import { User, LogOut, ShoppingBag } from 'lucide-react';

export default function ProfilePage() {
  const { user, setUser } = useContext(CartContext);
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    fetchUserData();
  }, [user, navigate]);

  const fetchUserData = async () => {
    try {
      const token = localStorage.getItem('token');
      
      // Fetch profile
      const profileRes = await fetch(
        `${import.meta.env.VITE_API_URL}users/profile/`,
        {
          headers: { 'Authorization': `Bearer ${token}` },
        }
      );

      if (profileRes.ok) {
        setProfile(await profileRes.json());
      }

      // Fetch orders
      const ordersRes = await fetch(
        `${import.meta.env.VITE_API_URL}orders/my_orders/`,
        {
          headers: { 'Authorization': `Bearer ${token}` },
        }
      );

      if (ordersRes.ok) {
        setOrders(await ordersRes.json());
      }
    } catch (err) {
      console.error('Error fetching user data:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    navigate('/');
  };

  if (!user) {
    return null;
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold text-gray-800 flex items-center gap-3">
              <User className="text-blue-600" size={40} />
              My Profile
            </h1>
          </div>
          <button
            onClick={handleLogout}
            className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition flex items-center gap-2"
          >
            <LogOut size={20} />
            Logout
          </button>
        </div>

        {/* Profile Info */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h2 className="text-sm font-semibold text-gray-600 uppercase mb-2">
                Username
              </h2>
              <p className="text-2xl font-bold text-gray-800">{user.username}</p>
            </div>
            <div>
              <h2 className="text-sm font-semibold text-gray-600 uppercase mb-2">
                Email
              </h2>
              <p className="text-2xl font-bold text-gray-800">{user.email}</p>
            </div>
            <div>
              <h2 className="text-sm font-semibold text-gray-600 uppercase mb-2">
                Full Name
              </h2>
              <p className="text-2xl font-bold text-gray-800">
                {user.first_name} {user.last_name}
              </p>
            </div>
            <div>
              <h2 className="text-sm font-semibold text-gray-600 uppercase mb-2">
                Member Since
              </h2>
              <p className="text-2xl font-bold text-gray-800">
                {new Date().toLocaleDateString()}
              </p>
            </div>
          </div>

          {profile && (
            <div className="mt-8 pt-8 border-t border-gray-200">
              <h3 className="text-xl font-bold text-gray-800 mb-4">
                Additional Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-gray-600">Major</label>
                  <p className="font-semibold text-gray-800">
                    {profile.major || 'Not specified'}
                  </p>
                </div>
                <div>
                  <label className="text-sm text-gray-600">Year</label>
                  <p className="font-semibold text-gray-800">
                    {profile.year || 'Not specified'}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Orders */}
        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
            <ShoppingBag className="text-blue-600" size={32} />
            My Orders
          </h2>

          {orders.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingBag size={64} className="mx-auto text-gray-400 mb-4" />
              <p className="text-gray-600 text-lg">No orders yet</p>
              <button
                onClick={() => navigate('/ticket')}
                className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
              >
                Browse Events
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition"
                >
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="text-lg font-bold text-gray-800">
                        {order.event_title}
                      </h3>
                      <p className="text-sm text-gray-600">
                        Order #{order.id} • {new Date(order.created_at).toLocaleDateString()}
                      </p>
                    </div>
                    <span
                      className={`px-4 py-2 rounded-full text-sm font-semibold ${
                        order.status === 'completed'
                          ? 'bg-green-100 text-green-800'
                          : order.status === 'pending'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {order.status.toUpperCase()}
                    </span>
                  </div>

                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-gray-600">
                        Quantity: <span className="font-semibold">{order.quantity}</span>
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-600">Total</p>
                      <p className="text-2xl font-bold text-blue-600">
                        ${parseFloat(order.total_price).toFixed(2)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
