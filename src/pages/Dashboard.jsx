import { useStore } from '../store/useStore';
import Shop from './Shop'; 

export default function Dashboard() {
  const currentUser = useStore(state => state.currentUser);
  const orders = useStore(state => state.orders) || [];
  const users = useStore(state => state.users) || [];
  const products = useStore(state => state.products) || [];

  // CUSTOMER VIEW
  if (currentUser?.role === 'customer') {
    return <Shop />;
  }

  // ADMIN & SELLER VIEW
  const greeting = new Date().getHours() < 12 ? 'Good morning' : 'Good afternoon';
  const totalSales = orders.filter(o => o.status !== 'cancelled').reduce((a,o) => a+o.total, 0);
  
  return (
    <div className="space-y-6">
      <div className="bg-[#5CB85C] rounded-xl p-8 text-white">
        <h2 className="text-2xl font-extrabold">{greeting}, {currentUser?.name}!</h2>
        <p className="text-sm mt-2 opacity-90">Welcome back to your dashboard.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
          <p className="text-[11px] uppercase text-[#7F8C8D] font-semibold mb-2">Total Sales</p>
          <p className="text-2xl font-extrabold text-[#388E3C]">₱{totalSales.toLocaleString()}</p>
        </div>
        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
          <p className="text-[11px] uppercase text-[#7F8C8D] font-semibold mb-2">Total Orders</p>
          <p className="text-2xl font-extrabold text-[#2C3E50]">{orders.length}</p>
        </div>
        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
          <p className="text-[11px] uppercase text-[#7F8C8D] font-semibold mb-2">Products</p>
          <p className="text-2xl font-extrabold text-[#388E3C]">{products.length}</p>
        </div>
        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
          <p className="text-[11px] uppercase text-[#7F8C8D] font-semibold mb-2">Users</p>
          <p className="text-2xl font-extrabold text-[#7B1FA2]">{users.length}</p>
        </div>
      </div>
    </div>
  );
}