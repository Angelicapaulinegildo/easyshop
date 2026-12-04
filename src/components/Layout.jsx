import { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';

const icons = {Dashboard:"▦",Products:"◇",Orders:"▤",Users:"♙",Reports:"▥",Shop:"🛍️",Cart:"🛒",Profile:"👤"};

export default function Layout() {
  const { currentUser, logout } = useStore();
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleLogout = () => { 
    logout(); 
    navigate('/login'); 
  };

  const navItems = currentUser?.role === 'admin' 
    ? ['Dashboard', 'Products', 'Orders', 'Users', 'Reports']
    : currentUser?.role === 'seller'
    ? ['Dashboard', 'Products', 'Orders']
    : ['Shop', 'Cart', 'Orders', 'Profile'];

  return (
    <div className="flex h-screen bg-[#F3F5F4] overflow-hidden relative">
      
      {/* MOBILE BACKDROP (Madilim na background kapag bukas ang menu) */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        ></div>
      )}

      {/* SIDEBAR */}
      <aside className={`
        fixed md:relative z-50 inset-y-0 left-0 w-64 bg-[#2E4632] text-[#B0C4B5] flex flex-col h-full 
        transition-transform duration-300 ease-in-out
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        <div className="p-6 pb-8 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
              <span className="bg-[#5CB85C] text-white w-8 h-8 flex items-center justify-center rounded-lg text-lg">E</span> EasyShop
            </h1>
            <span className="text-[11px] bg-white/10 text-white px-2.5 py-1 rounded-full mt-3 inline-block capitalize font-semibold">
              {currentUser?.role}
            </span>
          </div>
          {/* Close button sa loob ng sidebar para sa mobile */}
          <button 
            onClick={() => setIsSidebarOpen(false)}
            className="md:hidden text-white/50 hover:text-white text-2xl"
          >
            &times;
          </button>
        </div>

        <nav className="flex-1 px-3 space-y-1 overflow-y-auto">
          {navItems.map(item => (
            <NavLink 
              key={item} 
              to={item === 'Dashboard' ? '/' : `/${item.toLowerCase()}`}
              onClick={() => setIsSidebarOpen(false)} // Isara ang menu kapag pumili ng page
              className={({isActive}) => 
                `flex items-center gap-3 px-4 py-2.5 rounded-lg font-medium text-[13.5px] transition-all ${
                  isActive ? 'bg-[#5CB85C] text-white' : 'hover:bg-[#3B5A40] hover:text-white'
                }`
              }
            >
              <span className="text-[15px] w-5 text-center">{icons[item]}</span>
              {item}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 mt-auto">
          <button onClick={handleLogout} className="w-full border border-white/20 text-white py-2.5 rounded-lg font-semibold text-[13px] hover:bg-white/10 transition">
            Logout
          </button>
        </div>
      </aside>

      {/* MAIN AREA */}
      <main className="flex-1 flex flex-col min-w-0 h-full">
        <header className="h-[70px] bg-white border-b border-[#E2E8E5] px-4 md:px-8 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            
            {/* HAMBURGER BUTTON (Lalabas lang sa mobile) */}
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="md:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg focus:outline-none"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
              </svg>
            </button>

            <h1 className="text-xl font-bold text-[#2C3E50]">Workspace</h1>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-xs text-[#7F8C8D] font-medium hidden sm:block">
              {new Date().toLocaleDateString('en-PH', {month:'short', day:'numeric', year:'numeric'})}
            </span>
            <div className="w-9 h-9 rounded-full bg-[#E8F5E9] text-[#388E3C] flex items-center justify-center font-bold">
              {currentUser?.name.charAt(0).toUpperCase()}
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-4 sm:p-8 max-w-[1400px] w-full mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
}