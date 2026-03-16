
import React, { useState, useEffect } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { ShoppingCart, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [user, setUser] = useState(null);
  const [profileOpen, setProfileOpen] = useState(false);

  const location = useLocation();
  const { cart } = useCart();

  // Load user
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  // Navbar hide on scroll
  useEffect(() => {
    const controlNavbar = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY < 10) setIsVisible(true);
      else if (currentScrollY > lastScrollY) setIsVisible(false);
      else setIsVisible(true);

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", controlNavbar);
    return () => window.removeEventListener("scroll", controlNavbar);
  }, [lastScrollY]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    setProfileOpen(false);
  };

  const menu = [
    { name: "Home", path: "/" },
    { name: "Boys", path: "/boys" },
    { name: "Girls", path: "/girls" },
    { name: "Kids", path: "/kids" },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: 0 }}
        animate={{ y: isVisible ? 0 : -100 }}
        transition={{ duration: 0.4 }}
        className="fixed top-0 w-full z-[100] bg-[#3E2C23] shadow-2xl border-b border-[#8B5E3C]/20"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

          {/* LOGO */}
          <Link to="/" className="flex items-center">
            <h1 className="text-4xl font-black text-[#F5E6D3] tracking-tighter italic">
              HC<span className="text-[#8B5E3C]">.</span>
            </h1>
          </Link>

          {/* DESKTOP MENU */}
          <div className="hidden md:flex items-center bg-white/5 rounded-full px-8 py-2 border border-white/10 backdrop-blur-sm">
            <div className="flex space-x-10">
              {menu.map((item) => (
                <Link key={item.name} to={item.path} className="relative group py-1">
                  <span
                    className={`text-[11px] font-black uppercase tracking-[0.3em] transition-all ${
                      location.pathname === item.path
                        ? "text-[#8B5E3C]"
                        : "text-[#F5E6D3] group-hover:text-[#8B5E3C]"
                    }`}
                  >
                    {item.name}
                  </span>

                  <motion.span
                    className={`absolute -bottom-1 left-0 h-[2px] bg-[#8B5E3C] ${
                      location.pathname === item.path ? "w-full" : "w-0"
                    }`}
                    whileHover={{ width: "100%" }}
                  />
                </Link>
              ))}
            </div>
          </div>

          {/* RIGHT SIDE ICONS */}
          <div className="flex items-center space-x-4 relative">

            {/* PROFILE ICON */}
            <div className="border-r border-white/10 pr-4 mr-2 relative">
              {user ? (
                <div>
                  <button
                    onClick={() => setProfileOpen(!profileOpen)}
                    className="w-9 h-9 rounded-full bg-[#8B5E3C] text-white flex items-center justify-center font-bold text-sm shadow-lg"
                  >
                    {user.name.charAt(0).toUpperCase()}
                  </button>

                  <AnimatePresence>
                    {profileOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="absolute right-0 mt-3 w-[200px] bg-white rounded-xl shadow-xl border border-gray-200 z-50 p-4"
                      >
                        <p className="font-bold text-gray-800 text-sm">
                          {user.name}
                        </p>

                        <p className="text-xs text-gray-500 break-all">
                          {user.email}
                        </p>

                        <button
                          onClick={handleLogout}
                          className="mt-3 w-full bg-[#3E2C23] text-white py-2 rounded-lg text-sm font-bold hover:bg-[#8B5E3C]"
                        >
                          Logout
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link to="/auth">
                  <User
                    size={20}
                    className="text-[#F5E6D3] hover:text-[#8B5E3C]"
                  />
                </Link>
              )}
            </div>

            {/* CART */}
            <Link
              to="/cart"
              className="relative p-2.5 bg-[#8B5E3C] rounded-xl text-white hover:bg-white hover:text-[#8B5E3C] transition"
            >
              <ShoppingCart size={20} />

              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-white text-[#8B5E3C] text-[10px] font-black w-5 h-5 flex items-center justify-center rounded-full">
                  {cart.length}
                </span>
              )}
            </Link>

            {/* MOBILE MENU BUTTON */}
            <button
              onClick={() => setMenuOpen(true)}
              className="md:hidden text-[#F5E6D3]"
            >
              <FaBars size={24} />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* MOBILE SIDEBAR */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* OVERLAY */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 bg-black/80 z-[110] md:hidden"
            />

            {/* SIDEBAR */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.3 }}
              className="fixed top-0 right-0 h-full w-[80%] sm:w-[60%] bg-[#3E2C23] z-[120] p-8 flex flex-col md:hidden"
            >
              {/* CLOSE BUTTON */}
              <div className="flex justify-end mb-10">
                <button
                  onClick={() => setMenuOpen(false)}
                  className="text-[#F5E6D3]"
                >
                  <FaTimes size={28} />
                </button>
              </div>

              {/* MOBILE LINKS */}
              <div className="flex flex-col space-y-8 text-center">
                {menu.map((item) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    onClick={() => setMenuOpen(false)}
                    className="text-lg font-bold text-[#F5E6D3] hover:text-[#8B5E3C]"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>

            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;

