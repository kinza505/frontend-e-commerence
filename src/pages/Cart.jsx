import React from 'react';
import { useCart } from '../context/CartContext';
import { Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
  const { cart, removeFromCart, totalPrice } = useCart();
    const navigate = useNavigate(); 
  if (cart.length === 0) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-[#F5E6D3]">
        <h2 className="text-2xl font-bold text-[#8B5E3C]">Your cart is empty!</h2>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5E6D3] py-20 px-6">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl p-10 shadow-2xl">
        <h1 className="text-4xl font-black text-[#8B5E3C] mb-10">SHOPPING BAG</h1>
        
        {cart.map((item) => (
          <div key={item.id} className="flex items-center gap-6 border-b py-6 border-gray-100">
            <img src={item.images} className="w-24 h-24 object-cover rounded-xl" alt="" />
            <div className="flex-1">
              <h3 className="font-bold text-xl text-gray-800">{item.name}</h3>
              <p className="text-gray-500">Qty: {item.quantity} x Rs. {item.price}</p>
            </div>
            <div className="text-right">
              <p className="text-xl font-bold text-[#8B5E3C]">Rs. {item.price * item.quantity}</p>
              <button onClick={() => removeFromCart(item.id)} className="text-red-500 mt-2">
                <Trash2 size={20} />
              </button>
            </div>
          </div>
        ))}

        <div className="mt-10 flex justify-between items-center">
          <h2 className="text-3xl font-black text-gray-900">Total: Rs. {totalPrice}</h2>
      
<button 
  onClick={() => navigate('/checkout')}
  className="bg-[#8B5E3C] text-white px-10 py-4 rounded-2xl font-black tracking-widest hover:bg-[#6d4a30] transition-all shadow-xl active:scale-95"
>
  PROCEED TO CHECKOUT
</button>
        </div>
      </div>
    </div>
  );
};

export default Cart;