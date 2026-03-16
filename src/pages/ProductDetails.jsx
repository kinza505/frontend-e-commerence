import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { allProducts } from '../data';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';
import { Minus, Plus, ShoppingBag, ArrowLeft } from 'lucide-react';


const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  // پراڈکٹ تلاش کریں
  const product = allProducts.find((p) => p.id === parseInt(id));

  // متعلقہ پراڈکٹس (Related Products)
  const relatedProducts = allProducts
    .filter((p) => p.category === product?.category && p.id !== product?.id)
    .slice(0, 4);

  // جب بھی ID بدلے، پیج سب سے اوپر چلا جائے
  useEffect(() => {
    window.scrollTo(0, 0);
    setQuantity(1); // نیو پراڈکٹ پر کوانٹیٹی 1 کر دیں
  }, [id]);

  if (!product) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-[#F5E6D3]">
        <h1 className="text-3xl font-bold text-[#8B5E3C] mb-4">Product Not Found!</h1>
        <button
          onClick={() => navigate(-1)}
          className="bg-[#8B5E3C] text-white px-8 py-3 rounded-full font-bold shadow-lg hover:bg-[#6d4a30] transition-all"
        >
          Go Back to Shop
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* --- Breadcrumb / Header --- */}
      <div className="bg-[#F5E6D3] py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-[#8B5E3C] font-bold hover:underline"
          >
            <ArrowLeft size={20} /> Back to Collection
          </button>
          <div className="text-center md:text-right">
            <h2 className="text-2xl font-black text-[#8B5E3C] uppercase tracking-tighter">{product.name}</h2>
            <p className="text-gray-500 text-sm">Home / {product.category} / {product.name}</p>
          </div>
        </div>
      </div>

      {/* --- Main Product Section --- */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-2 gap-16">

        {/* Left: Product Image */}
        <div className="relative group overflow-hidden rounded-[30px] shadow-2xl border-[10px] border-[#F5E6D3]">
          <img
            src={product.images}
            alt={product.name}
            className="w-full h-[550px] object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>

        {/* Right: Product Info */}
        <div className="flex flex-col justify-center">
          <span className="text-[#8B5E3C] font-bold tracking-[0.2em] uppercase text-xs mb-3">Premium Handcrafted Decor</span>
          <h1 className="text-5xl font-black text-gray-900 mb-6 leading-tight">{product.name}</h1>

          <div className="flex items-center gap-6 mb-8">
            <p className="text-4xl font-bold text-[#8B5E3C]">Rs. {product.price}.00</p>
            <div className="flex text-yellow-500">★★★★★</div>
          </div>

          <p className="text-gray-600 text-lg leading-relaxed mb-8 italic border-l-4 border-[#8B5E3C] pl-6 bg-gray-50 py-4 rounded-r-xl">
            {product.desc || "Exclusively handcrafted with the finest materials to ensure durability and a timeless aesthetic for your collection."}
          </p>

          {/* Quantity Selector */}
          <div className="flex items-center gap-6 mb-10">
            <span className="font-bold text-gray-700 uppercase text-sm">Quantity:</span>
            <div className="flex items-center border-2 border-[#F5E6D3] rounded-full px-2 py-1">
              <button
                onClick={() => quantity > 1 && setQuantity(quantity - 1)}
                className="p-2 hover:bg-[#F5E6D3] rounded-full transition-colors text-[#8B5E3C]"
              >
                <Minus size={20} />
              </button>
              <span className="w-12 text-center font-bold text-xl text-gray-800">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="p-2 hover:bg-[#F5E6D3] rounded-full transition-colors text-[#8B5E3C]"
              >
                <Plus size={20} />
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-12">

            <button
              onClick={() => addToCart(product, quantity)}
              className="flex-[2] bg-[#8B5E3C] text-white py-5 rounded-2xl font-black text-sm tracking-widest hover:bg-[#6d4a30] transition-all shadow-xl active:scale-95 flex items-center justify-center gap-2"
            >
              <ShoppingBag size={20} /> ADD TO CART
            </button>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-2 gap-y-4 pt-8 border-t border-gray-100">
            <div className="flex items-center gap-3 text-sm font-semibold text-gray-500">
              <span className="text-[#8B5E3C]">✔</span> 100% Secure Checkout
            </div>
            <div className="flex items-center gap-3 text-sm font-semibold text-gray-500">
              <span className="text-[#8B5E3C]">✔</span> Free Shipping Pakistan
            </div>
            <div className="flex items-center gap-3 text-sm font-semibold text-gray-500">
              <span className="text-[#8B5E3C]">✔</span> Easy 7-Day Returns
            </div>
            <div className="flex items-center gap-3 text-sm font-semibold text-gray-500">
              <span className="text-[#8B5E3C]">✔</span> Artisan Verified
            </div>
          </div>
        </div>
      </div>

      {/* --- Related Products Section --- */}
      {relatedProducts.length > 0 && (
        <div className="bg-gray-50 py-24 px-6 border-t border-gray-100">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col items-center mb-16">
              <h2 className="text-4xl font-black text-[#8B5E3C] uppercase tracking-tighter mb-2">You May Also Like</h2>
              <div className="w-24 h-1.5 bg-[#8B5E3C] rounded-full"></div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
              {relatedProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetails;