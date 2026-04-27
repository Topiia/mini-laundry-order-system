const BASE_URL = 'http://127.0.0.1:8000';

export const api = {
  createOrder: async (data) => {
    const res = await fetch(`${BASE_URL}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error('Failed to create order');
    return res.json();
  },

  getOrders: async (queryParams = {}) => {
    const params = new URLSearchParams();
    if (queryParams.status) params.append('status', queryParams.status);
    if (queryParams.customer_name) params.append('customer_name', queryParams.customer_name);
    if (queryParams.phone) params.append('phone', queryParams.phone);

    const url = params.toString() ? `${BASE_URL}/orders?${params}` : `${BASE_URL}/orders`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Failed to fetch orders');
    return res.json();
  },

  updateStatus: async (orderId, status) => {
    const res = await fetch(`${BASE_URL}/orders/${orderId}/status`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status })
    });
    if (!res.ok) throw new Error('Failed to update status');
    return res.json();
  },

  getDashboard: async () => {
    const res = await fetch(`${BASE_URL}/dashboard`);
    if (!res.ok) throw new Error('Failed to fetch dashboard data');
    return res.json();
  }
};
