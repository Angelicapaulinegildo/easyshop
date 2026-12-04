import { useStore } from '../store/useStore';

export default function Reports() {
  const { orders } = useStore();
  const valid = orders.filter(o => o.status !== 'cancelled');
  const sales = valid.reduce((a,o) => a + o.total, 0);
  
  const byStatus = ["pending","processing","shipped","completed","cancelled"].map(s => ({
    s, n: orders.filter(o => o.status === s).length
  }));

  const exportCSV = () => {
    const rows = [["Order ID","Customer","Date","Total","Status"], ...orders.map(o => [o.id, o.customerName, o.date, o.total, o.status])];
    const csv = rows.map(r => r.map(v => `"${String(v).replace(/"/g,'""')}"`).join(",")).join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], {type: "text/csv"}));
    a.download = "easyshop-orders.csv";
    a.click();
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
          <p className="text-[11px] uppercase tracking-wide text-[#7F8C8D] font-semibold mb-3">Gross Sales</p>
          <p className="text-2xl font-extrabold text-[#388E3C]">₱{sales.toLocaleString()}</p>
        </div>
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
          <p className="text-[11px] uppercase tracking-wide text-[#7F8C8D] font-semibold mb-3">Total Orders</p>
          <p className="text-2xl font-extrabold text-[#2C3E50]">{orders.length}</p>
        </div>
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
          <p className="text-[11px] uppercase tracking-wide text-[#7F8C8D] font-semibold mb-3">Completed</p>
          <p className="text-2xl font-extrabold text-[#388E3C]">{orders.filter(o => o.status === 'completed').length}</p>
        </div>
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
          <p className="text-[11px] uppercase tracking-wide text-[#7F8C8D] font-semibold mb-3">Average Order</p>
          <p className="text-2xl font-extrabold text-[#7B1FA2]">₱{valid.length ? (sales / valid.length).toLocaleString() : '0'}</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h2 className="font-bold text-lg mb-6 text-[#2C3E50]">Orders by Status</h2>
        <div className="space-y-4">
          {byStatus.map(x => (
            <div key={x.s}>
              <div className="flex justify-between text-xs font-bold mb-1.5 text-[#2C3E50]">
                <span className="capitalize">{x.s}</span>
                <span>{x.n}</span>
              </div>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-[#5CB85C] rounded-full transition-all" style={{ width: `${orders.length ? (x.n / orders.length) * 100 : 0}%` }}></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-between items-end mb-4">
        <div>
          <h2 className="text-xl font-bold text-[#2C3E50]">Sales Records</h2>
          <p className="text-sm text-[#7F8C8D]">Order totals for valid orders.</p>
        </div>
        <button onClick={exportCSV} className="bg-[#E8F5E9] text-[#388E3C] px-4 py-2 rounded-lg text-sm font-bold hover:bg-green-100 transition">
          Export CSV
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm min-w-[600px]">
            <thead className="bg-[#F8FAF9] text-[#7F8C8D] text-[11px] uppercase tracking-wider font-semibold border-b border-gray-100">
              <tr>
                <th className="px-6 py-4">Order ID</th>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Total</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {valid.slice().reverse().map(o => (
                <tr key={o.id} className="border-b border-gray-50 hover:bg-gray-50">
                  <td className="px-6 py-4 text-[#2C3E50]">#{o.id.slice(-6)}</td>
                  <td className="px-6 py-4 text-[#2C3E50]">{o.customerName}</td>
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
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}