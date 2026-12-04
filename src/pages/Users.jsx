import { useStore } from '../store/useStore';

export default function Users() {
  const { currentUser, users, deleteUser } = useStore();

  return (
    <div>
      <div className="flex justify-between items-end mb-6">
        <div>
          <h2 className="text-xl font-bold text-[#2C3E50]">User Accounts</h2>
          <p className="text-sm text-[#7F8C8D]">Manage registered admins, sellers, and customers.</p>
        </div>
        <span className="text-xs text-[#7F8C8D]">{users.length} total accounts</span>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm min-w-[600px]">
            <thead className="bg-[#F8FAF9] text-[#7F8C8D] text-[11px] uppercase tracking-wider font-semibold border-b border-gray-100">
              <tr>
                <th className="px-6 py-4">Name</th>
                <th className="px-6 py-4">Email</th>
                <th className="px-6 py-4">Role</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u.id} className="border-b border-gray-50 hover:bg-gray-50">
                  <td className="px-6 py-4 font-bold text-[#2C3E50]">{u.name}</td>
                  <td className="px-6 py-4 text-[#2C3E50]">{u.email}</td>
                  <td className="px-6 py-4">
                    <span className="bg-[#E8F5E9] text-[#388E3C] px-3 py-1.5 rounded-full text-[11px] font-bold capitalize">
                      {u.role}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    {u.id === currentUser.id ? (
                      <span className="text-[#7F8C8D] text-xs">Current account</span>
                    ) : (
                      <button onClick={() => { if(confirm('Remove this user?')) deleteUser(u.id) }} className="bg-red-50 text-[#D32F2F] px-3 py-1.5 rounded-md text-xs font-bold hover:bg-red-100 transition">
                        Remove
                      </button>
                    )}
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