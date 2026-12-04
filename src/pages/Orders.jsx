import { useStore } from '../store/useStore';

export default function Orders() {
  const { currentUser, orders, updateOrderStatus, products } = useStore();

  let list = orders;
  if (currentUser.role === 'customer') {
    list = orders.filter(o => o.customerId === currentUser.id);
  } else if (currentUser.role === 'seller') {
    const myProductIds = products.filter(p => p.sellerId === currentUser.id).map(p => p.id);
    list = orders.filter(o => o.items.some(i => myProductIds.includes(i.productId)));
  }

  if(list.length === 0) return (
    <div className="text-center py-16 bg-[#F8FAF9] rounded-xl border border-dashed border-[#D1DDD5]">
      <div className="text-4xl opacity-50 mb-3">▤</div>
      <h3 className="font-bold text-[#2C3E50] mb-1">No orders found</h3>
      <p className="text-sm text-[#7F8C8D]">Order history will appear here.</p>
    </div>
  );

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl font-bold text-[#2C3E50]">{currentUser.role === 'customer' ? 'My Orders' : 'Order Management'}</h2>
        <p className="text-sm text-[#7F8C8D]">Review and update order status.</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm min-w-[600px]">
            <thead className="bg-[#F8FAF9] text-[#7F8C8D] text-[11px] uppercase tracking-wider font-semibold border-b border-gray-100">
              <tr>
                <th className="px-6 py-4">Order</th>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Items</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Total</th>
                <th className="px-6 py-4">Status</th>
                {currentUser.role !== 'customer' && <th className="px-6 py-4">Action</th>}
              </tr>
            </thead>
            <tbody>
              {list.slice().reverse().map(o => (
                <tr key={o.id} className="border-b border-gray-50 hover:bg-gray-50">
                  <td className="px-6 py-4 text-[#2C3E50]">#{o.id.slice(-6)}</td>
                  <td className="px-6 py-4 text-[#2C3E50]">{o.customerName}</td>
                  <td className="px-6 py-4 text-[#2C3E50]">{o.items.reduce((a,i) => a+i.qty, 0)} item(s)</td>
                  <td className="px-6 py-4 text-[#2C3E50]">{new Date(o.date).toLocaleDateString()}</td>
                  <td className="px-6 py-4 font-semibold text-[#2C3E50]">₱{o.total.toLocaleString()}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1.5 rounded-full text-[11px] font-bold capitalize
                      ${o.status === 'pending' ? 'bg-[#FFF8E1] text-[#F57C00]' : 
                        o.status === 'cancelled' ? 'bg-[#FFEBEE] text-[#D32F2F]' : 
                        'bg-[#E8F5E9] text-[#388E3C]'}`}>
                      {o.status}
                    </span>
                  </td>
                  {currentUser.role !== 'customer' && (
                    <td className="px-6 py-4">
                      <select 
                        value={o.status} 
                        onChange={(e) => updateOrderStatus(o.id, e.target.value)}
                        className="border border-gray-200 rounded-md p-2 text-xs font-semibold text-[#2C3E50] outline-none bg-white focus:border-[#5CB85C]"
                      >
                        <option value="pending">pending</option>
                        <option value="processing">processing</option>
                        <option value="shipped">shipped</option>
                        <option value="completed">completed</option>
                        <option value="cancelled">cancelled</option>
                      </select>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}