import { useState } from 'react';
import { useStore } from '../store/useStore';

export default function Products() {
  const { currentUser, products, deleteProduct, saveProduct } = useStore();
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({ name: '', category: '', price: '', stock: '', image: '', description: '' });

  const myProducts = currentUser.role === 'seller' 
    ? products.filter(p => p.sellerId === currentUser.id) 
    : products;

  const openEdit = (p) => { setForm(p); setEditId(p.id); setShowModal(true); };

  // Function para magbasa ng litrato mula sa files
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        // Kinoconvert ang file papuntang Base64 text para ma-save sa localStorage
        setForm({ ...form, image: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Kung walang inupload na image, lagyan natin ng default placeholder
    const finalImage = form.image || "https://www.istockphoto.com/illustrations/missing-file-pictures";
    saveProduct({ ...form, image: finalImage, price: Number(form.price), stock: Number(form.stock) }, editId);
    setShowModal(false);
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#2C3E50]">{currentUser.role === 'seller' ? 'My Catalog' : 'All Products'}</h2>
          <p className="text-sm text-[#7F8C8D]">Manage product details, prices, and inventory.</p>
        </div>
        <button onClick={() => { setEditId(null); setForm({ name: '', category: '', price: '', stock: '', image: '', description: '' }); setShowModal(true); }} className="bg-[#5CB85C] hover:bg-[#4CAF50] text-white px-4 py-2 rounded-lg text-sm font-bold transition">
          + Add Product
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm min-w-[600px]">
            <thead className="bg-[#F8FAF9] text-[#7F8C8D] text-[11px] uppercase tracking-wider font-semibold border-b border-gray-100">
              <tr>
                <th className="px-6 py-4">Product</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Price</th>
                <th className="px-6 py-4">Stock</th>
                {currentUser.role === 'admin' && <th className="px-6 py-4">Seller</th>}
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {myProducts.map(p => (
                <tr key={p.id} className="border-b border-gray-50 hover:bg-gray-50">
                  <td className="px-6 py-4 font-bold text-[#2C3E50] flex items-center gap-3">
                    <img src={p.image} alt={p.name} className="w-10 h-10 rounded-md object-cover border border-gray-200" />
                    {p.name}
                  </td>
                  <td className="px-6 py-4 text-[#2C3E50]">{p.category}</td>
                  <td className="px-6 py-4 text-[#2C3E50]">₱{p.price.toLocaleString()}</td>
                  <td className="px-6 py-4 text-[#2C3E50]">{p.stock}</td>
                  {currentUser.role === 'admin' && <td className="px-6 py-4 text-[#7F8C8D]">{useStore.getState().users.find(u => u.id === p.sellerId)?.name || 'Unknown'}</td>}
                  <td className="px-6 py-4 space-x-2">
                    <button onClick={() => openEdit(p)} className="bg-gray-100 text-gray-700 px-3 py-1.5 rounded-md text-xs font-bold hover:bg-gray-200 transition">Edit</button>
                    <button onClick={() => { if(confirm('Delete product?')) deleteProduct(p.id) }} className="bg-red-50 text-[#D32F2F] px-3 py-1.5 rounded-md text-xs font-bold hover:bg-red-100 transition">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ADD/EDIT MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
          <div className="bg-white rounded-xl max-w-md w-full p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-bold text-lg text-[#2C3E50]">{editId ? 'Edit Product' : 'Add Product'}</h2>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-700 text-xl">&times;</button>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* IMAGE UPLOAD SECTION */}
              <div>
                <label className="block text-xs font-semibold mb-2 text-[#2C3E50]">Product Photo</label>
                <div className="flex items-center gap-4">
                  {form.image ? (
                    <img src={form.image} alt="Preview" className="w-16 h-16 rounded-lg object-cover border border-gray-200 shadow-sm" />
                  ) : (
                    <div className="w-16 h-16 rounded-lg bg-gray-100 flex items-center justify-center text-gray-400 border border-gray-200">📷</div>
                  )}
                  <div className="flex-1">
                    <input 
                      type="file" 
                      accept="image/*" 
                      onChange={handleImageUpload} 
                      className="block w-full text-xs text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-green-50 file:text-[#388E3C] hover:file:bg-green-100 transition"
                    />
                    <p className="text-[10px] text-gray-400 mt-1">Select image from your device.</p>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1 text-[#2C3E50]">Product name</label>
                <input required value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="w-full border border-gray-200 rounded-lg p-2.5 text-sm outline-none focus:border-[#5CB85C]" />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-1 text-[#2C3E50]">Price (₱)</label>
                  <input required type="number" value={form.price} onChange={e => setForm({...form, price: e.target.value})} className="w-full border border-gray-200 rounded-lg p-2.5 text-sm outline-none focus:border-[#5CB85C]" />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1 text-[#2C3E50]">Stock</label>
                  <input required type="number" value={form.stock} onChange={e => setForm({...form, stock: e.target.value})} className="w-full border border-gray-200 rounded-lg p-2.5 text-sm outline-none focus:border-[#5CB85C]" />
                </div>
              </div>
              
              <div>
                <label className="block text-xs font-semibold mb-1 text-[#2C3E50]">Category</label>
                <input required value={form.category} onChange={e => setForm({...form, category: e.target.value})} className="w-full border border-gray-200 rounded-lg p-2.5 text-sm outline-none focus:border-[#5CB85C]" />
              </div>
              
              <div>
                <label className="block text-xs font-semibold mb-1 text-[#2C3E50]">Description</label>
                <textarea value={form.description} onChange={e => setForm({...form, description: e.target.value})} className="w-full border border-gray-200 rounded-lg p-2.5 text-sm outline-none focus:border-[#5CB85C]" rows="2"></textarea>
              </div>
              
              <button type="submit" className="w-full bg-[#5CB85C] hover:bg-[#4CAF50] text-white py-2.5 rounded-lg font-bold mt-2 transition">
                Save Product
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}