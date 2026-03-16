import React, { useState } from "react";
import ProductCard from "../components/ProductCard";
import { girlsProducts, girlsCategories } from "../data";
import CategorySection from "../components/CategorySection";

function Girls() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProducts = activeCategory === "All" 
    ? girlsProducts 
    : girlsProducts.filter(product => product.category === activeCategory);

  return (
    <div className="min-h-screen bg-[#F5E6D3] p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-[#8B5E3C] text-center mb-8 uppercase tracking-widest">Girls Collection</h1>

        <CategorySection 
          categories={girlsCategories} 
          activeCategory={activeCategory} 
          setActiveCategory={setActiveCategory} 
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Girls;