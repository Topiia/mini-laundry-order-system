import { useState, useEffect } from 'react';
import { api } from '../api/api';

const STATUSES = ['', 'RECEIVED', 'PROCESSING', 'READY', 'DELIVERED'];

function Orders() {
  const [orders, setOrders] = useState([]);
  const [filters, setFilters] = useState({ status: '', customer_name: '', phone: '' });
  const [updatingId, setUpdatingId] = useState(null);
  const [newStatus, setNewStatus] = useState('');

  const fetchOrders = async () => {
    try {
      const data = await api.getOrders(filters);
      setOrders(data);
    } catch (err) {
      console.error(err.message);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleFilter = (e) => {
    e.preventDefault();
    fetchOrders();
  };

  const handleStatusUpdate = async (orderId) => {
    if (!newStatus) return;
    try {
      await api.updateStatus(orderId, newStatus);
      setUpdatingId(null);
      setNewStatus('');
      fetchOrders();
    } catch (err) {
      console.error(err.message);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Orders</h1>

      {/* Filters */}
      <form onSubmit={handleFilter} className="flex flex-wrap gap-3 mb-6">
        <input
          className="border rounded px-3 py-2 text-sm"
          placeholder="Customer name"
          value={filters.customer_name}
          onChange={(e) => setFilters({ ...filters, customer_name: e.target.value })}
        />
        <input
          className="border rounded px-3 py-2 text-sm"
          placeholder="Phone"
          value={filters.phone}
          onChange={(e) => setFilters({ ...filters, phone: e.target.value })}
        />
        <select
          className="border rounded px-3 py-2 text-sm"
          value={filters.status}
          onChange={(e) => setFilters({ ...filters, status: e.target.value })}
        >
          {STATUSES.map((s) => <option key={s} value={s}>{s || 'All Statuses'}</option>)}
        </select>
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded text-sm hover:bg-blue-700">
          Filter
        </button>
      </form>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="px-4 py-2 border">ID</th>
              <th className="px-4 py-2 border">Name</th>
              <th className="px-4 py-2 border">Phone</th>
              <th className="px-4 py-2 border">Status</th>
              <th className="px-4 py-2 border">Total</th>
              <th className="px-4 py-2 border">Action</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="hover:bg-gray-50">
                <td className="px-4 py-2 border">{order.id}</td>
                <td className="px-4 py-2 border">{order.customer_name}</td>
                <td className="px-4 py-2 border">{order.phone}</td>
                <td className="px-4 py-2 border">{order.status}</td>
                <td className="px-4 py-2 border">₹{order.total_amount}</td>
                <td className="px-4 py-2 border">
                  {updatingId === order.id ? (
                    <div className="flex gap-2">
                      <select
                        className="border rounded px-2 py-1 text-xs"
                        value={newStatus}
                        onChange={(e) => setNewStatus(e.target.value)}
                      >
                        <option value="">Select</option>
                        {STATUSES.filter(Boolean).map((s) => <option key={s}>{s}</option>)}
                      </select>
                      <button
                        onClick={() => handleStatusUpdate(order.id)}
                        className="bg-green-600 text-white px-2 py-1 rounded text-xs hover:bg-green-700"
                      >
                        Save
                      </button>
                      <button
                        onClick={() => setUpdatingId(null)}
                        className="text-gray-500 text-xs px-2"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => { setUpdatingId(order.id); setNewStatus(''); }}
                      className="text-blue-600 text-xs hover:underline"
                    >
                      Update Status
                    </button>
                  )}
                </td>
              </tr>
            ))}
            {orders.length === 0 && (
              <tr>
                <td colSpan="6" className="text-center py-6 text-gray-400">No orders found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Orders;
