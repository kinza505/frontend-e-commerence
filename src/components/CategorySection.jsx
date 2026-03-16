import React from 'react';

const CategorySection = ({ categories, activeCategory, setActiveCategory }) => {
  return (
    <div className="flex flex-wrap justify-center gap-6 mb-10">
      {/* "All" Button */}
      <div 
        onClick={() => setActiveCategory("All")}
        className="flex flex-col items-center cursor-pointer group"
      >
        <div className={`w-20 h-20 md:w-24 md:h-24 rounded-full border-4 flex items-center justify-center bg-white transition-all ${activeCategory === "All" ? "border-[#8B5E3C] scale-110 shadow-lg" : "border-transparent"}`}>
           <span className="text-[#8B5E3C] font-bold">ALL</span>
        </div>
        <p className={`mt-2 font-medium ${activeCategory === "All" ? "text-[#8B5E3C]" : "text-gray-600"}`}>All</p>
      </div>

      {categories.map((cat) => (
        <div 
          key={cat.id} 
          onClick={() => setActiveCategory(cat.name)}
          className="flex flex-col items-center cursor-pointer group"
        >
          <div className={`w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden border-4 transition-all ${activeCategory === cat.name ? "border-[#8B5E3C] scale-110 shadow-lg" : "border-white group-hover:border-[#8B5E3C]"}`}>
            <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
          </div>
          <p className={`mt-2 font-medium ${activeCategory === cat.name ? "text-[#8B5E3C]" : "text-gray-600"}`}>
            {cat.name}
          </p>
        </div>
      ))}
    </div>
  );
};

export default CategorySection;