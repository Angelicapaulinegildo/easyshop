import { useStore } from '../store/useStore';

export default function Profile() {
  const currentUser = useStore(state => state.currentUser);

  if (!currentUser) return null;

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
        
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-8 text-center sm:text-left">
          <div className="w-24 h-24 rounded-full bg-[#E8F5E9] text-[#388E3C] flex items-center justify-center text-4xl font-extrabold shadow-inner">
            {currentUser.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h2 className="text-2xl font-bold text-[#2C3E50]">{currentUser.name}</h2>
            <p className="text-[#7F8C8D] mt-1">{currentUser.email}</p>
            <span className="inline-block mt-3 bg-[#E8F5E9] text-[#388E3C] px-4 py-1.5 rounded-full text-xs font-bold capitalize">
              {currentUser.role}
            </span>
          </div>
        </div>

        <hr className="border-gray-100 mb-6" />

        <div>
          <h3 className="font-bold text-[#2C3E50] mb-2">Account Information</h3>
          <p className="text-sm text-[#7F8C8D] leading-relaxed">
            Your account information is securely stored locally in this browser demo. If you wish to change your details, please contact the administrator.
          </p>
        </div>

      </div>
    </div>
  );
}