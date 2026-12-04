import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useStore } from './store/useStore';
import Layout from './components/Layout';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import Shop from './pages/Shop';
import Cart from './pages/Cart';
import Orders from './pages/Orders';
import Products from './pages/Products';
import Users from './pages/Users';
import Reports from './pages/Reports';
import Profile from './pages/Profile'; // <--- IDINAGDAG NATIN ITO

function ProtectedRoute({ children }) {
  const currentUser = useStore(state => state.currentUser);
  return currentUser ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Auth />} />
        
        <Route path="/" element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }>
          <Route index element={<Dashboard />} />
          <Route path="shop" element={<Shop />} />
          <Route path="cart" element={<Cart />} />
          <Route path="orders" element={<Orders />} />
          <Route path="products" element={<Products />} />
          <Route path="users" element={<Users />} />
          <Route path="reports" element={<Reports />} />
          <Route path="profile" element={<Profile />} /> {/* <--- IDINAGDAG NATIN ITO */}
        </Route>
      </Routes>
    </BrowserRouter>
  );
}