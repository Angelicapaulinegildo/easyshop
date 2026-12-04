import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  
  const login = useStore(state => state.login);
  const register = useStore(state => state.register);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault(); 
    setError('');

    if(isLogin) {
      if(login(form.email, form.password)) navigate('/');
      else setError("Invalid email or password.");
    } else {
      if(register(form.name, form.email, form.password)) {
        setIsLogin(true);
        alert("Account created! Please sign in.");
      } else {
        setError("Email is already registered.");
      }
    }
  };

  return (
    <main className="min-h-screen grid grid-cols-1 md:grid-cols-2 bg-white">
      
      <section className="hidden md:flex flex-col justify-center p-[9vh_9%] bg-[#2E4632] text-white relative overflow-hidden">
        <div className="w-12 h-12 rounded-xl bg-[#5CB85C] flex items-center justify-center text-2xl font-extrabold mb-12">E</div>
        <p className="text-[#9CBDA4] text-[11px] font-bold tracking-[2px] mb-4">ONLINE SHOPPING SYSTEM</p>
        <h1 className="text-5xl lg:text-6xl font-extrabold leading-tight tracking-tighter mb-6">
          Shopping made<br/><span className="text-[#5CB85C]">simple.</span>
        </h1>
        <p className="text-[#B0C4B5] max-w-xs text-sm leading-relaxed">
          Discover products, manage your store, and shop with ease.
        </p>
      </section>

      <section className="flex items-center justify-center p-6 bg-[#F3F5F4]">
        <div className="w-full max-w-[410px] bg-white p-8 sm:p-10 rounded-2xl shadow-[0_10px_25px_rgba(0,0,0,0.1)]">
          
          <div className="flex items-center gap-2 mb-8 text-[#2E4632]">
            <div className="w-8 h-8 rounded-lg bg-[#2E4632] text-white flex items-center justify-center font-bold">E</div>
            <strong className="text-lg">EasyShop</strong>
          </div>

          <h2 className="text-2xl font-extrabold mb-1">{isLogin ? 'Welcome back' : 'Create account'}</h2>
          <p className="text-[#7F8C8D] text-sm mb-6">
            {isLogin ? 'Sign in to continue to your account.' : 'Register as a customer to start shopping.'}
          </p>

          {error && <div className="bg-red-50 text-[#D32F2F] p-3 rounded-lg text-sm mb-4">{error}</div>}

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div>
                <label className="block text-xs font-semibold mb-1">Full name</label>
                <input required type="text" value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="w-full border border-gray-200 rounded-lg p-3 text-sm outline-none focus:border-[#5CB85C] focus:ring-2 focus:ring-green-100" placeholder="Your full name"/>
              </div>
            )}
            <div>
              <label className="block text-xs font-semibold mb-1">Email address</label>
              <input required type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} className="w-full border border-gray-200 rounded-lg p-3 text-sm outline-none focus:border-[#5CB85C] focus:ring-2 focus:ring-green-100" placeholder="you@example.com"/>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Password</label>
              <input required type="password" minLength={6} value={form.password} onChange={e => setForm({...form, password: e.target.value})} className="w-full border border-gray-200 rounded-lg p-3 text-sm outline-none focus:border-[#5CB85C] focus:ring-2 focus:ring-green-100" placeholder="Enter your password"/>
            </div>
            
            <button type="submit" className="w-full bg-[#5CB85C] text-white py-3 rounded-lg font-bold mt-2 hover:bg-[#4CAF50] transition">
              {isLogin ? 'Sign in' : 'Create account'}
            </button>
          </form>

          <p className="text-center text-sm text-[#7F8C8D] mt-6">
            {isLogin ? "Don't have an account? " : "Already registered? "}
            <button onClick={() => { setIsLogin(!isLogin); setError(''); }} className="text-[#5CB85C] font-bold hover:underline">
              {isLogin ? 'Create account' : 'Sign in'}
            </button>
          </p>
        </div>
      </section>
    </main>
  );
}