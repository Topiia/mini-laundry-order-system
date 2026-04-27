import { useState } from 'react';
import { api } from '../api/api';

const GARMENTS = ['Shirt', 'Pants', 'Saree'];

function CreateOrder() {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [items, setItems] = useState([{ garment_type: 'Shirt', quantity: 1 }]);
  const [result, setResult] = useState(null);

  const addItem = () => setItems([...items, { garment_type: 'Shirt', quantity: 1 }]);

  const removeItem = (index) => setItems(items.filter((_, i) => i !== index));

  const updateItem = (index, field, value) => {
    const updated = [...items];
    updated[index][field] = field === 'quantity' ? parseInt(value) : value;
    setItems(updated);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = await api.createOrder({
        customer_name: customerName,
        phone,
        items
      });
      setResult(data);
    } catch (err) {
      console.error(err.message);
    }
  };

  return (
    <div className="max-w-lg mx-auto">
      <h1 className="text-2xl font-bold mb-6">Create Order</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Customer Name</label>
          <input
            className="w-full border rounded px-3 py-2"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Phone</label>
          <input
            className="w-full border rounded px-3 py-2"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
        </div>

        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="text-sm font-medium">Items</label>
            <button type="button" onClick={addItem} className="text-sm text-blue-600 hover:underline">
              + Add Item
            </button>
          </div>
          {items.map((item, index) => (
            <div key={index} className="flex gap-2 mb-2">
              <select
                className="border rounded px-2 py-2 flex-1"
                value={item.garment_type}
                onChange={(e) => updateItem(index, 'garment_type', e.target.value)}
              >
                {GARMENTS.map((g) => <option key={g}>{g}</option>)}
              </select>
              <input
                type="number"
                min="1"
                className="border rounded px-2 py-2 w-20"
                value={item.quantity}
                onChange={(e) => updateItem(index, 'quantity', e.target.value)}
              />
              {items.length > 1 && (
                <button type="button" onClick={() => removeItem(index)} className="text-red-500 text-sm px-2">
                  ✕
                </button>
              )}
            </div>
          ))}
        </div>

        <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
          Submit Order
        </button>
      </form>

      {result && (
        <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded">
          <p className="font-medium text-green-800">Order Created!</p>
          <p className="text-sm text-gray-700">Order ID: <strong>{result.order_id}</strong></p>
          <p className="text-sm text-gray-700">Total: <strong>₹{result.total_amount}</strong></p>
          <p className="text-sm text-gray-700">Status: <strong>{result.status}</strong></p>
        </div>
      )}
    </div>
  );
}

export default CreateOrder;
