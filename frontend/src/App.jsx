import { Routes, Route, NavLink } from 'react-router-dom';
import CreateOrder from './pages/CreateOrder';
import Orders from './pages/Orders';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b px-6 py-3 flex gap-6">
        <NavLink
          to="/"
          className={({ isActive }) => isActive ? 'font-semibold text-blue-600' : 'text-gray-600 hover:text-blue-600'}
        >
          Dashboard
        </NavLink>
        <NavLink
          to="/create"
          className={({ isActive }) => isActive ? 'font-semibold text-blue-600' : 'text-gray-600 hover:text-blue-600'}
        >
          Create Order
        </NavLink>
        <NavLink
          to="/orders"
          className={({ isActive }) => isActive ? 'font-semibold text-blue-600' : 'text-gray-600 hover:text-blue-600'}
        >
          Orders
        </NavLink>
      </nav>

      <main className="p-6">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/create" element={<CreateOrder />} />
          <Route path="/orders" element={<Orders />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
