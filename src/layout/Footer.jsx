import React from 'react';
import { Link } from 'react-router-dom';
import { 
  MapPin, Phone, Mail, Facebook, 
  Instagram, Twitter, Heart 
} from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#3E2C23] text-[#F5E6D3] pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
        
        {/* Section 1: Brand Identity */}
        <div className="space-y-6">
          <h2 className="text-4xl font-black tracking-tighter text-white">
            HC<span className="text-[#8B5E3C]">.</span>
          </h2>
          <p className="text-gray-400 text-sm leading-relaxed font-medium">
            Handcraft-E is dedicated to bringing you the finest handmade products crafted with love and tradition. Every piece tells a story of artistry.
          </p>
          <div className="flex gap-4">
            <SocialIcon icon={<Facebook size={20} />} />
            <SocialIcon icon={<Instagram size={20} />} />
            <SocialIcon icon={<Twitter size={20} />} />
          </div>
        </div>

        {/* Section 2: Quick Navigation */}
        <div>
          <h3 className="text-white font-black uppercase tracking-widest mb-6 border-l-4 border-[#8B5E3C] pl-3">
            Quick Links
          </h3>
          <ul className="space-y-4 text-sm font-bold text-gray-400 uppercase tracking-tight">
            <li><Link to="/" className="hover:text-[#8B5E3C] transition-colors">Home</Link></li>
            <li><Link to="/boys" className="hover:text-[#8B5E3C] transition-colors">Boys Collection</Link></li>
            <li><Link to="/girls" className="hover:text-[#8B5E3C] transition-colors">Girls Collection</Link></li>
            <li><Link to="/kids" className="hover:text-[#8B5E3C] transition-colors">Kids Wear</Link></li>
            {/* <li><Link to="/admin" className="hover:text-[#8B5E3C] transition-colors">Admin Portal</Link></li> */}
          </ul>
        </div>

        {/* Section 3: Contact & Location */}
        <div>
          <h3 className="text-white font-black uppercase tracking-widest mb-6 border-l-4 border-[#8B5E3C] pl-3">
            Find Us
          </h3>
          <ul className="space-y-5">
            <li className="flex items-start gap-4">
              <MapPin className="text-[#8B5E3C] shrink-0" size={24} />
              <div className="text-sm">
                <p className="font-black text-white">Fatomand, Gujranwala</p>
                <p className="text-gray-400">Punjab, Pakistan - 52250</p>
              </div>
            </li>
            <li className="flex items-center gap-4 text-sm">
              <Phone className="text-[#8B5E3C]" size={20} />
              <span className="text-gray-400 font-bold">+92 3146639301</span>
            </li>
            <li className="flex items-center gap-4 text-sm">
              <Mail className="text-[#8B5E3C]" size={20} />
              <span className="text-gray-400 font-bold">info@handcraft-e.com</span>
            </li>
          </ul>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-[10px] uppercase font-black tracking-[0.3em] text-gray-500 text-center">
          © 2026 Handcraft-E. All Rights Reserved. Crafted with <Heart size={10} className="inline text-red-500" /> in Gujranwala.
        </p>
      </div>
    </footer>
  );
};

// Social Icon Component
const SocialIcon = ({ icon }) => (
  <div className="w-10 h-10 bg-[#2d1f18] rounded-xl flex items-center justify-center text-gray-400 hover:bg-[#8B5E3C] hover:text-white transition-all cursor-pointer shadow-lg">
    {icon}
  </div>
);

export default Footer;