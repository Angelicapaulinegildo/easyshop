import { useState } from 'react';
import { useStore } from '../store/useStore';

export default function Shop() {
  const products = useStore(state => state.products) || [];
  const addToCart = useStore(state => state.addToCart);
  const [search, setSearch] = useState('');
  const [msg, setMsg] = useState('');

  const handleAdd = (p) => {
    if(addToCart(p)) {
      setMsg(`Added ${p.name} to cart!`);
      setTimeout(() => setMsg(''), 2000);
    }
  };

  const filtered = products.filter(p => (p.name + p.category).toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      {msg && <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-[#2E4632] text-white px-6 py-3 rounded-lg font-bold shadow-lg z-50">{msg}</div>}
      
      <div className="bg-[#E8F5E9] text-[#388E3C] px-4 py-3 rounded-lg text-sm mb-6 font-medium">
        Browse products from our sellers. Add items to your cart and checkout when ready.
      </div>

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#2C3E50]">Explore Products</h2>
          <p className="text-sm text-[#7F8C8D]">{products.length} products available</p>
        </div>
        <div className="relative w-full sm:w-72">
          <svg className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
          <input type="text" placeholder="Search by name or category..." value={search} onChange={e => setSearch(e.target.value)} className="w-full border border-gray-200 rounded-lg pl-10 pr-4 py-2 text-sm outline-none focus:border-[#5CB85C]" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filtered.map(p => (
          <div key={p.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:-translate-y-1 hover:shadow-md transition duration-200 flex flex-col group">
            
            {/* IMAGE CONTAINER NA MAY FALLBACK */}
            <div className="h-44 bg-[#F8FAF9] overflow-hidden relative">
              <img 
                src={p.image || "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=500&q=80"} 
                alt={p.name} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                onError={(e) => {
                  // Kapag nag-fail mag-load ang image, gagamit ng default image
                  e.target.onerror = null; 
                  e.target.src = "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=500&q=80";
                }}
              />
            </div>

            <div className="p-4 flex flex-col flex-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#7F8C8D] bg-gray-100 self-start px-2 py-1 rounded-full">{p.category}</span>
              <h3 className="font-bold mt-2 text-[#2C3E50]">{p.name}</h3>
              <p className="text-xs text-[#7F8C8D] mb-4 flex-1">{p.description}</p>
              <div className="flex justify-between items-center mt-auto">
                <span className="font-extrabold text-[#2C3E50]">₱{p.price.toLocaleString()}</span>
                <button onClick={() => handleAdd(p)} disabled={p.stock < 1} className="bg-[#5CB85C] text-white px-3 py-1.5 rounded-md text-xs font-bold disabled:opacity-50 hover:bg-[#4CAF50] transition">
                  {p.stock < 1 ? 'Sold out' : 'Add +'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}