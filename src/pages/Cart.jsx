import { useState } from 'react';
import { useStore } from '../store/useStore';
import { useNavigate } from 'react-router-dom';

export default function Cart() {
  const { cart, changeQty, removeFromCart, processOrder } = useStore();
  const navigate = useNavigate();
  const [showCheckout, setShowCheckout] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const total = cart.reduce((a,i) => a + (i.price * i.qty), 0);

  const handlePlaceOrder = () => {
    setShowCheckout(false);
    processOrder();
    setShowSuccess(true);
  };

  if(cart.length === 0) return (
    <div className="text-center py-16 bg-[#F8FAF9] rounded-xl border border-dashed border-[#D1DDD5]">
      <div className="text-4xl opacity-50 mb-3">🛒</div>
      <h3 className="font-bold text-[#2C3E50] mb-1">Your cart is empty</h3>
      <p className="text-sm text-[#7F8C8D] mb-6">Explore the shop and add products you like.</p>
      <button onClick={() => navigate('/shop')} className="bg-[#5CB85C] text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-[#4CAF50] transition">Go to Shop</button>
    </div>
  );

  return (
    // Container ng Cart Page
    <div className="max-w-3xl mx-auto pb-28 md:pb-0 relative">
      
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h2 className="font-bold text-lg mb-4 text-[#2C3E50]">Shopping Cart</h2>
        
        {cart.map(i => (
          <div key={i.productId} className="flex flex-col sm:flex-row justify-between sm:items-center py-4 border-b border-gray-100 gap-4">
            <div>
              <strong className="block text-[#2C3E50]">{i.name}</strong>
              <span className="text-[11px] text-[#7F8C8D]">₱{i.price} each</span>
              <div className="flex gap-2 items-center mt-2">
                <button onClick={() => changeQty(i.productId, -1)} className="bg-gray-100 px-3 py-1 rounded text-xs font-bold hover:bg-gray-200">-</button>
                <span className="text-xs font-semibold">{i.qty}</span>
                <button onClick={() => changeQty(i.productId, 1)} className="bg-gray-100 px-3 py-1 rounded text-xs font-bold hover:bg-gray-200">+</button>
                <button onClick={() => removeFromCart(i.productId)} className="bg-red-50 text-red-500 px-3 py-1 rounded text-xs font-bold ml-2 hover:bg-red-100">Remove</button>
              </div>
            </div>
            <strong className="text-[#2C3E50] sm:text-right">₱{(i.price * i.qty).toLocaleString()}</strong>
          </div>
        ))}
      </div>

      {/* STICKY CHECKOUT BAR */}
      <div className="fixed bottom-0 left-0 right-0 md:static md:mt-6 bg-white border-t md:border border-gray-200 md:rounded-xl p-4 flex flex-col sm:flex-row justify-between items-center gap-4 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] md:shadow-sm z-40">
        <div className="flex justify-between w-full sm:w-auto items-center">
          <span className="text-sm font-semibold text-[#7F8C8D]">Total</span>
          <span className="text-xl font-extrabold text-[#2C3E50] ml-4">₱{total.toLocaleString()}</span>
        </div>
        <button 
          onClick={() => setShowCheckout(true)} 
          className="w-full sm:w-auto bg-[#5CB85C] text-white px-8 py-3 rounded-lg font-bold hover:bg-[#4CAF50] transition shadow-sm"
        >
          Proceed to Checkout
        </button>
      </div>

      {/* CHECKOUT MODAL */}
      {showCheckout && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
          <div className="bg-white rounded-xl max-w-sm w-full p-6">
            <h2 className="font-bold text-lg mb-1 text-[#2C3E50]">Confirm Order</h2>
            <p className="text-sm text-[#7F8C8D] mb-4">Please review your order details before placing it.</p>
            <div className="flex justify-between text-sm mb-2"><span className="text-[#7F8C8D]">Items</span><span className="font-semibold">{cart.reduce((a,b)=>a+b.qty,0)}</span></div>
            <div className="flex justify-between text-sm mb-4"><span className="text-[#7F8C8D]">Shipping</span><span className="font-semibold">Free</span></div>
            <div className="flex justify-between font-extrabold text-lg pt-4 border-t border-dashed border-gray-200 mb-6 text-[#2C3E50]">
              <span>Total</span><span>₱{total.toLocaleString()}</span>
            </div>
            <div className="flex gap-3">
              <button onClick={() => setShowCheckout(false)} className="flex-1 bg-green-50 text-green-700 py-3 rounded-lg font-bold hover:bg-green-100 transition">Cancel</button>
              <button onClick={handlePlaceOrder} className="flex-1 bg-[#5CB85C] text-white py-3 rounded-lg font-bold hover:bg-[#4CAF50] transition">Place Order</button>
            </div>
          </div>
        </div>
      )}

      {/* SUCCESS MODAL */}
      {showSuccess && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
          <div className="bg-white rounded-xl max-w-sm w-full p-6 text-center">
            <div className="w-16 h-16 bg-[#E8F5E9] text-[#5CB85C] rounded-full flex items-center justify-center text-3xl mx-auto mb-4 animate-[scaleIn_0.4s_ease-out]">✓</div>
            <h2 className="text-xl font-extrabold mb-2 text-[#2C3E50]">Order Placed!</h2>
            <p className="text-sm text-[#7F8C8D] mb-6">Your order has been placed successfully. You can track its status in the "Orders" section.</p>
            <button onClick={() => { setShowSuccess(false); navigate('/orders'); }} className="w-full bg-[#5CB85C] text-white py-3 rounded-lg font-bold hover:bg-[#4CAF50] transition">View My Orders</button>
          </div>
        </div>
      )}
    </div>
  );
}