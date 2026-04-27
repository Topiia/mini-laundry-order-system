import { useState, useEffect } from 'react';
import { api } from '../api/api';

function Dashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await api.getDashboard();
        setData(result);
      } catch (err) {
        console.error(err.message);
      }
    };
    fetchData();
  }, []);

  if (!data) return <p className="text-gray-500">Loading...</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="bg-white border rounded p-4">
          <p className="text-sm text-gray-500">Total Orders</p>
          <p className="text-3xl font-bold mt-1">{data.total_orders}</p>
        </div>
        <div className="bg-white border rounded p-4">
          <p className="text-sm text-gray-500">Total Revenue</p>
          <p className="text-3xl font-bold mt-1">₹{data.total_revenue}</p>
        </div>
      </div>

      <h2 className="text-lg font-semibold mb-3">Orders by Status</h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {Object.entries(data.orders_per_status).map(([status, count]) => (
          <div key={status} className="bg-white border rounded p-4">
            <p className="text-sm text-gray-500">{status}</p>
            <p className="text-2xl font-bold mt-1">{count}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
