import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CreditCard, Truck, ChevronLeft, ShieldCheck, 
  CheckCircle, Calendar, Lock, Info 
} from 'lucide-react';

const Checkout = () => {
  const { cart, totalPrice, clearCart } = useCart(); 
  const navigate = useNavigate();

  
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [showSuccess, setShowSuccess] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '', email: '', address: '', city: '', phone: '',
    cardNumber: '', expiry: '', cvv: ''
  });

  const [errors, setErrors] = useState({});
  const shippingCharges = 200;
  const grandTotal = totalPrice + shippingCharges;

  // --- Real-time Input Validation Logic ---
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    let filteredValue = value;

    if (name === 'fullName' || name === 'city') {
      // Only Alphabets and Spaces
      filteredValue = value.replace(/[^a-zA-Z\s]/g, '');
    } else if (name === 'email') {
      // Only Letters, Numbers, @, ., _
      filteredValue = value.replace(/[^a-zA-Z0-9@._]/g, '');
    } else if (name === 'phone' || name === 'cardNumber' || name === 'cvv') {
      // Only Numbers
      filteredValue = value.replace(/[^0-9]/g, '');
    } else if (name === 'address') {
      // Only Alphabets, Numbers and Spaces
      filteredValue = value.replace(/[^a-zA-Z0-9\s]/g, '');
    }

    setFormData({ ...formData, [name]: filteredValue });
  };

  const validateForm = () => {
    let newErrors = {};
    if (!formData.fullName) newErrors.fullName = "Name is required";
    if (!formData.email.includes('@')) newErrors.email = "Valid email required";
    if (!formData.address) newErrors.address = "Address is required";
    if (!formData.city) newErrors.city = "City is required";
    if (formData.phone.length < 11) newErrors.phone = "Phone must be 11 digits";

    if (paymentMethod === 'card') {
      if (formData.cardNumber.length < 16) newErrors.cardNumber = "Enter 16 digit card number";
      if (!formData.expiry) newErrors.expiry = "Expiry required";
      if (formData.cvv.length < 3) newErrors.cvv = "CVV required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

 // Checkout.jsx میں تبدیلی

const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (validateForm()) {
        const orderData = {
            fullName: formData.fullName,
            email: formData.email,
            phone: formData.phone,
            address: formData.address,
            city: formData.city,
            items: cart, // تمام کارٹ آئٹمز
            totalAmount: grandTotal,
            paymentMethod: paymentMethod
        };

        try {
            const response = await fetch('https://frontend-handcraft-ne42.vercel.app/api/orders', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(orderData)
            });

            const result = await response.json();

            if (result.success) {
                setShowSuccess(true);
                clearCart();
            } else {
                alert("Something went wrong. Please try again.");
            }
        } catch (error) {
            console.error("Order Submission Error:", error);
            alert("Backend server is not running!");
        }
    }
};

  return (
    <div className="min-h-screen bg-[#F5E6D3] py-12 px-4 md:px-10">
      <div className="max-w-7xl mx-auto">
        
        {/* Navigation */}
        <div className="flex items-center gap-4 mb-10">
          <button onClick={() => navigate('/cart')} className="p-3 bg-white rounded-full text-[#8B5E3C] shadow-lg hover:bg-[#8B5E3C] hover:text-white transition-all">
            <ChevronLeft size={24} />
          </button>
          <h1 className="text-4xl font-black text-[#8B5E3C] tracking-tighter uppercase italic">Secure Checkout</h1>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* LEFT: SHIPPING & PAYMENT */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Shipping Details */}
            <div className="bg-white rounded-[35px] p-8 shadow-xl border-b-8 border-[#8B5E3C]">
              <h2 className="text-2xl font-black text-gray-800 mb-8 flex items-center gap-3">
                <Truck className="text-[#8B5E3C]" /> SHIPPING DETAILS
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <InputField label="Full Name (Alphabets only)" name="fullName" value={formData.fullName} onChange={handleInputChange} error={errors.fullName} />
                <InputField label="Email Address (@ . _ allowed)" name="email" value={formData.email} onChange={handleInputChange} error={errors.email} />
                <div className="md:col-span-2">
                   <InputField label="Delivery Address (No Symbols)" name="address" value={formData.address} onChange={handleInputChange} error={errors.address} />
                </div>
                <InputField label="City (Alphabets only)" name="city" value={formData.city} onChange={handleInputChange} error={errors.city} />
                <InputField label="Phone Number (Numbers only)" name="phone" maxLength="11" value={formData.phone} onChange={handleInputChange} error={errors.phone} />
              </div>
            </div>

            {/* Payment Selection */}
            <div className="bg-white rounded-[35px] p-8 shadow-xl border-b-8 border-[#8B5E3C]">
              <h2 className="text-2xl font-black text-gray-800 mb-8 flex items-center gap-3">
                <ShieldCheck className="text-[#8B5E3C]" /> PAYMENT METHOD
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                <PaymentCard id="cod" label="Cash on Delivery" icon={<Truck />} active={paymentMethod === 'cod'} onClick={() => setPaymentMethod('cod')} />
                <PaymentCard id="card" label="Debit / Credit Card" icon={<CreditCard />} active={paymentMethod === 'card'} onClick={() => setPaymentMethod('card')} />
              </div>

              {/* Animated Card Form */}
              <AnimatePresence>
                {paymentMethod === 'card' && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="space-y-6 overflow-hidden border-t-2 border-gray-50 pt-6">
                    <InputField label="Card Number" name="cardNumber" maxLength="16" placeholder="XXXX XXXX XXXX XXXX" value={formData.cardNumber} onChange={handleInputChange} error={errors.cardNumber} />
                    <div className="grid grid-cols-2 gap-4">
                      <InputField label="Expiry Date" name="expiry" placeholder="MM/YY" value={formData.expiry} onChange={handleInputChange} error={errors.expiry} />
                      <InputField label="CVV" name="cvv" maxLength="3" placeholder="123" value={formData.cvv} onChange={handleInputChange} error={errors.cvv} />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* RIGHT: ORDER SUMMARY */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-[40px] p-8 shadow-2xl sticky top-28 border-t-[15px] border-[#8B5E3C]">
              <h2 className="text-3xl font-black text-[#8B5E3C] mb-8 italic uppercase tracking-tighter">Order Summary</h2>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-gray-500 font-bold">
                  <span>Cart Subtotal</span>
                  <span>Rs. {totalPrice}.00</span>
                </div>
                <div className="flex justify-between text-gray-500 font-bold">
                  <span>Delivery Charges</span>
                  <span className="text-[#8B5E3C]">Rs. {shippingCharges}.00</span>
                </div>
                <div className="h-[2px] bg-gray-100 my-4"></div>
                <div className="flex justify-between items-center">
                  <span className="text-xl font-black text-gray-800">GRAND TOTAL</span>
                  <span className="text-4xl font-black text-[#8B5E3C]">Rs. {grandTotal}.00</span>
                </div>
              </div>

              <div className="bg-blue-50 p-4 rounded-2xl flex items-start gap-3 mb-8">
                <Info className="text-blue-500 mt-1" size={20} />
                <p className="text-blue-700 text-xs font-bold leading-relaxed">
                  NOTE: Your order will be delivered within <span className="underline">3 - 4 working days</span>. Please keep your phone active.
                </p>
              </div>

              <button type="submit" className="w-full bg-[#8B5E3C] text-white py-6 rounded-2xl font-black uppercase tracking-widest hover:bg-[#6d4a30] transition-all shadow-xl active:scale-95 flex items-center justify-center gap-3">
                <Lock size={20}/> CONFIRM & PLACE ORDER
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* --- SUCCESS POPUP --- */}
      <AnimatePresence>
        {showSuccess && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-[#3E2C23]/80 backdrop-blur-lg">
            <motion.div initial={{ y: 100, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="bg-white rounded-[50px] p-10 max-w-lg w-full text-center shadow-2xl border-b-[15px] border-[#8B5E3C]">
              <div className="flex justify-center mb-6 text-green-500">
                <CheckCircle size={100} strokeWidth={3} />
              </div>
              <h2 className="text-5xl font-black text-gray-900 mb-2 tracking-tighter uppercase">ORDER PLACED!</h2>
              <p className="text-[#8B5E3C] font-bold text-lg mb-8 italic underline">Order #HC-{Math.floor(Math.random() * 9000 + 1000)}</p>
              
              <div className="bg-[#F5E6D3] p-8 rounded-[30px] mb-8">
                <div className="flex items-center justify-center gap-3 text-gray-800 font-black text-sm uppercase mb-2">
                  <Calendar size={20} className="text-[#8B5E3C]"/> ESTIMATED DELIVERY
                </div>
                <p className="text-2xl font-black text-[#8B5E3C]">3 - 4 WORKING DAYS</p>
              </div>

              <button onClick={() => navigate('/')} className="w-full bg-[#8B5E3C] text-white py-5 rounded-2xl font-black uppercase tracking-widest hover:bg-[#6d4a30] transition-all">
                CONTINUE SHOPPING
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

// Reusable Components
const InputField = ({ label, error, ...props }) => (
  <div className="flex flex-col gap-2 w-full">
    <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest ml-2 italic">{label}</label>
    <input {...props} autoComplete="off" className={`w-full bg-gray-50 border-2 rounded-2xl px-5 py-4 outline-none transition-all font-bold text-gray-700 ${error ? 'border-red-400 focus:border-red-500' : 'border-gray-100 focus:border-[#8B5E3C]'}`} />
    {error && <span className="text-[10px] text-red-500 font-black ml-2 uppercase tracking-tighter">{error}</span>}
  </div>
);

const PaymentCard = ({ label, icon, active, onClick }) => (
  <div onClick={onClick} className={`flex items-center gap-4 p-6 border-4 rounded-3xl cursor-pointer transition-all ${active ? 'border-[#8B5E3C] bg-[#F5E6D3]' : 'border-gray-100 hover:bg-gray-50'}`}>
    <div className={`p-3 rounded-xl ${active ? 'bg-[#8B5E3C] text-white' : 'bg-gray-100 text-gray-400'}`}>{icon}</div>
    <span className={`font-black uppercase tracking-tighter text-sm ${active ? 'text-[#8B5E3C]' : 'text-gray-400'}`}>{label}</span>
  </div>
);

export default Checkout;