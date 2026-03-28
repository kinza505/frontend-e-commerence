import React, { useEffect, useState } from 'react';
import { Trash2, Package, DollarSign, Users, ShoppingBag, RefreshCw } from 'lucide-react';

const Admin = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // ڈیٹا بیس سے آرڈرز لانے کا فنکشن
  const fetchOrders = async () => {
    setLoading(true);
    try {
      const response = await fetch('https://backend-e-commerence.vercel.app/api/orders');
      const data = await response.json();
      setOrders(data);
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // آرڈر ڈیلیٹ کرنے کا فنکشن
  const deleteOrder = async (id) => {
    if (window.confirm("Are you sure you want to delete this order?")) {
      try {
        const response = await fetch(`https://frontend-handcraft-ne42.vercel.app/api/orders/${id}`, {
          method: 'DELETE',
        });
        const result = await response.json();
        if (result.success) {
          setOrders(orders.filter(order => order._id !== id));
        }
      } catch (error) {
        alert("Delete failed!");
      }
    }
  };

  // ٹوٹل کیلکولیشنز
  const totalRevenue = orders.reduce((acc, order) => acc + order.totalAmount, 0);

  return (
    <div className="min-h-screen bg-[#F5E6D3] p-4 md:p-10">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-4xl font-black text-[#8B5E3C] tracking-tighter">ADMIN DASHBOARD</h1>
            <p className="text-gray-500 font-bold uppercase text-xs tracking-widest">Manage your Handcraft Store</p>
          </div>
          <button onClick={fetchOrders} className="p-3 bg-white text-[#8B5E3C] rounded-full shadow-lg hover:rotate-180 transition-all duration-500">
            <RefreshCw size={24} />
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <StatCard icon={<ShoppingBag />} label="Total Orders" value={orders.length} color="bg-blue-500" />
          <StatCard icon={<DollarSign />} label="Total Revenue" value={`Rs. ${totalRevenue}`} color="bg-green-500" />
          <StatCard icon={<Users />} label="Customer Base" value={new Set(orders.map(o => o.email)).size} color="bg-purple-500" />
        </div>

        {/* Orders Table */}
        <div className="bg-white rounded-[40px] shadow-2xl overflow-hidden border-b-[12px] border-[#8B5E3C]">
          <div className="p-8 border-b border-gray-100 flex justify-between items-center bg-white">
            <h2 className="text-2xl font-black text-gray-800 italic uppercase">Recent Orders</h2>
            <span className="bg-[#F5E6D3] text-[#8B5E3C] px-4 py-1 rounded-full text-xs font-black">LIVE UPDATES</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 text-gray-400 text-[10px] uppercase tracking-[0.2em] font-black">
                  <th className="p-6">Customer</th>
                  <th className="p-6">Items</th>
                  <th className="p-6">Total Amount</th>
                  <th className="p-6">Status</th>
                  <th className="p-6 text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {loading ? (
                   <tr><td colSpan="5" className="p-20 text-center text-[#8B5E3C] font-bold">Loading Orders...</td></tr>
                ) : orders.length === 0 ? (
                    <tr><td colSpan="5" className="p-20 text-center text-gray-400 font-bold">No orders found yet.</td></tr>
                ) : (
                  orders.map((order) => (
                    <tr key={order._id} className="hover:bg-gray-50 transition-colors group">
                      <td className="p-6">
                        <p className="font-black text-gray-800">{order.customerName}</p>
                        <p className="text-xs text-gray-400 font-medium">{order.email}</p>
                        <p className="text-[10px] text-[#8B5E3C] font-bold mt-1 uppercase">{order.city}</p>
                      </td>
                      <td className="p-6 text-xs text-gray-500 font-bold">
                        {order.items.map(item => `${item.quantity}x ${item.name}`).join(', ')}
                      </td>
                      <td className="p-6 font-black text-gray-900">Rs. {order.totalAmount}</td>
                      <td className="p-6">
                        <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-[10px] font-black uppercase">
                          {order.paymentMethod === 'cod' ? 'Pending COD' : 'Paid'}
                        </span>
                      </td>
                      <td className="p-6 text-center">
                        <button 
                          onClick={() => deleteOrder(order._id)}
                          className="p-3 bg-red-50 text-red-500 rounded-2xl hover:bg-red-500 hover:text-white transition-all shadow-sm"
                        >
                          <Trash2 size={18} />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

// Stats Card Component
const StatCard = ({ icon, label, value, color }) => (
  <div className="bg-white p-8 rounded-[35px] shadow-xl flex items-center gap-6 border-b-4 border-gray-100">
    <div className={`p-4 rounded-2xl text-white shadow-lg ${color}`}>
      {icon}
    </div>
    <div>
      <p className="text-gray-400 text-xs font-black uppercase tracking-widest">{label}</p>
      <h3 className="text-2xl font-black text-gray-800">{value}</h3>
    </div>
  </div>
);

export default Admin;