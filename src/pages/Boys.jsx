import React, { useState } from "react";
import ProductCard from "../components/ProductCard";
import { boysProducts, boysCategories } from "../data";
import CategorySection from "../components/CategorySection";

function Boys() {
  const [activeCategory, setActiveCategory] = useState("All");

  // Filtering Logic
  const filteredProducts = activeCategory === "All" 
    ? boysProducts 
    : boysProducts.filter(product => product.category === activeCategory);

  return (
    <div className="min-h-screen bg-[#F5E6D3] p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-[#8B5E3C] text-center mb-8 uppercase tracking-widest">Boys Collection</h1>

        {/* Top Categories */}
        <CategorySection 
          categories={boysCategories} 
          activeCategory={activeCategory} 
          setActiveCategory={setActiveCategory} 
        />

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            <p className="col-span-full text-center text-gray-500 py-10">No products found in this category.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Boys;
