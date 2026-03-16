
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, User, ArrowRight, CheckCircle2, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Auth = () => {

  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });

  const [popup, setPopup] = useState({ show: false, message: "", type: "" });

  const showPopup = (message, type = "error") => {
    setPopup({ show: true, message, type });

    setTimeout(() => {
      setPopup({ show: false, message: "", type: "" });
    }, 2000);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    if (name === "name") {
      const filteredValue = value.replace(/[^a-zA-Z\s]/g, "");
      setFormData({ ...formData, [name]: filteredValue });

    } else if (name === "email") {
      const filteredValue = value.replace(/[^a-zA-Z0-9@._]/g, "");
      setFormData({ ...formData, [name]: filteredValue });

    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!isLogin) {
      if (formData.name.length < 5) {
        showPopup("Name must be at least 5 characters");
        return;
      }
    }

    const emailRegex = /^[A-Za-z0-9._]+@[A-Za-z0-9]+\.(com)$/;

    if (!emailRegex.test(formData.email)) {
      showPopup("Email must contain @ and .com");
      return;
    }

    if (formData.password.length < 8) {
      showPopup("Password must be at least 8 characters");
      return;
    }

    showPopup(isLogin ? "Login Successful" : "Account Created", "success");

    localStorage.setItem(
      "user",
      JSON.stringify({
        name: formData.name || "User",
        email: formData.email
      })
    );

    setTimeout(() => {
      navigate('/');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#F5E6D3] flex items-center justify-center p-6 font-sans relative">

      {/* BACK BUTTON */}
      <button
        onClick={() => navigate(-1)}
        className="absolute top-6 left-6 flex items-center gap-2 bg-[#3E2C23] text-white px-4 py-2 rounded-xl hover:bg-[#8B5E3C] transition"
      >
        <ArrowLeft size={18} /> Back
      </button>

      {/* Popup */}
      <AnimatePresence>
        {popup.show && (
          <motion.div
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 20, opacity: 1 }}
            exit={{ y: -50, opacity: 0 }}
            className={`fixed top-5 left-1/2 -translate-x-1/2 px-6 py-3 rounded-xl text-white font-bold shadow-xl z-50
            ${popup.type === "success" ? "bg-green-600" : "bg-red-500"}`}
          >
            {popup.message}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl w-full bg-white rounded-[40px] shadow-2xl overflow-hidden flex flex-col md:flex-row border-b-[15px] border-[#8B5E3C]"
      >

        {/* LEFT */}
        <div className="md:w-1/2 bg-[#3E2C23] p-12 flex flex-col justify-between text-[#F5E6D3]">

          <div>
            <h2 className="text-5xl font-black italic mb-4">
              HC<span className="text-[#8B5E3C]">.</span>
            </h2>
            <p className="text-[#8B5E3C] font-bold text-xs uppercase tracking-widest">
              Premium Handcraft Boutique
            </p>
          </div>

          <div>
            <h3 className="text-3xl font-black uppercase">
              {isLogin ? "Welcome Back" : "Create Account"}
            </h3>
            <p className="text-gray-400 text-sm mt-3">
              Experience handmade luxury products.
            </p>
          </div>

          <div className="flex items-center gap-3 text-xs opacity-70">
            <CheckCircle2 size={16} /> Verified Artisans
          </div>

        </div>

        {/* RIGHT */}
        <div className="md:w-1/2 p-10 md:p-16">

          <h1 className="text-4xl font-black text-[#3E2C23] mb-8">
            {isLogin ? "Sign In" : "Register"}
          </h1>

          <form onSubmit={handleSubmit} className="space-y-6">

            <AnimatePresence>
              {!isLogin && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <label className="text-xs font-bold text-gray-400 uppercase">
                    Full Name
                  </label>

                  <div className="relative mt-2">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8B5E3C]" size={18} />

                    <input
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Minimum 5 characters"
                      className="w-full bg-gray-50 border rounded-2xl py-4 pl-12 pr-4 outline-none focus:border-[#8B5E3C]"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* EMAIL */}
            <div>
              <label className="text-xs font-bold text-gray-400 uppercase">
                Email
              </label>

              <div className="relative mt-2">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8B5E3C]" size={18} />

                <input
                  name="email"
                  type="text"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="example@email.com"
                  className="w-full bg-gray-50 border rounded-2xl py-4 pl-12 pr-4 outline-none focus:border-[#8B5E3C]"
                />
              </div>
            </div>

            {/* PASSWORD */}
            <div>
              <label className="text-xs font-bold text-gray-400 uppercase">
                Password
              </label>

              <div className="relative mt-2">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8B5E3C]" size={18} />

                <input
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="Minimum 8 characters"
                  className="w-full bg-gray-50 border rounded-2xl py-4 pl-12 pr-4 outline-none focus:border-[#8B5E3C]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-[#3E2C23] text-white py-5 rounded-2xl font-black uppercase hover:bg-[#8B5E3C] flex items-center justify-center gap-3"
            >
              {isLogin ? "Login" : "Create Account"} <ArrowRight size={18} />
            </button>

          </form>

          <div className="mt-8 text-center text-sm">
            {isLogin ? "Don't have an account?" : "Already have an account?"}

            <button
              onClick={() => setIsLogin(!isLogin)}
              className="ml-2 text-[#8B5E3C] font-bold"
            >
              {isLogin ? "Register" : "Login"}
            </button>
          </div>

        </div>

      </motion.div>
    </div>
  );
};

export default Auth;

