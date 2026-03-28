import React from 'react';
import { useNavigate } from 'react-router-dom';

const ProductCard = ({ product }) => {
  const navigate = useNavigate();

  return (
    <div 
      onClick={() => navigate(`/product/${product.id}`)}
      className="group bg-white rounded-2xl shadow-sm overflow-hidden border border-[#F5E6D3] transition-all duration-500 hover:shadow-xl cursor-pointer"
    >
      <div className="relative h-80 overflow-hidden">
        <img 
          src={product.images} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
        />

        {/* Optional: Button only for desktop */}
        <div className="hidden sm:flex absolute inset-0 bg-black/20 items-end justify-center opacity-0 group-hover:opacity-100 transition">
          <button 
            className="w-full bg-[#8B5E3C] text-white py-4 font-bold tracking-widest uppercase text-sm"
          >
            View Details
          </button>
        </div>
      </div>

      <div className="p-5 text-center">
        <h3 className="text-lg font-bold text-[#8B5E3C] truncate">{product.name}</h3>
        <p className="text-xl font-bold text-gray-800 mt-1 font-mono">Rs. {product.price}</p>
      </div>
    </div>
  );
};

export default ProductCard;