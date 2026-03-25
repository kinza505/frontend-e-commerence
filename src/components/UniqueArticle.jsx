import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import img1 from '../assets/kd-10.jpg';
import img2 from '../assets/by-6.jpg';
import img3 from '../assets/by-21.jpg';
import img4 from '../assets/h-grl.jpg';
import img5 from '../assets/grlkd.jpg';
// GSAP Plugins رجسٹر کریں
gsap.registerPlugin(ScrollTrigger);   

const categories = [
  { id: 1, title: "KIDS ARTICALS", img: img1, url: "/kids", col: "lg:mt-24" },
  { id: 2, title: "BOYS JEWELRY", img: img2, url: "/boys", col: "lg:mt-0" },
  { id: 3, title: "HANDMADE WALLETS", img: img3, url: "/boys", col: "lg:mt-12 lg:scale-110 z-10" }, 
  { id: 4, title: "GIRLS CHARM", img: img4, url: "/girls", col: "lg:mt-0" },
  { id: 5, title: "KIDS ARTICALS", img: img5, url: "/kids", col: "lg:mt-24" },
];

const CategoryCard = ({ item }) => {
  const navigate = useNavigate();
  const cardRef = useRef(null);
  const overlayRef = useRef(null);

  // Smooth GSAP Hover Effect
  const onHover = () => {
    gsap.to(cardRef.current, { y: -15, scale: 1.02, duration: 0.5, ease: "power2.out" });
    gsap.to(overlayRef.current, { opacity: 1, duration: 0.3 });
  };

  const onHoverExit = () => {
    gsap.to(cardRef.current, { y: 0, scale: 1, duration: 0.5, ease: "power2.out" });
    gsap.to(overlayRef.current, { opacity: 0, duration: 0.3 });
  };

  return (
    <div
      ref={cardRef}
      onMouseEnter={onHover}
      onMouseLeave={onHoverExit}
      onClick={() => navigate(item.url)}
      className={`relative cursor-pointer group rounded-[2rem] overflow-hidden bg-white border border-[#F5E6D3] flex flex-col items-center justify-between ${item.col} transition-shadow duration-500 shadow-lg hover:shadow-[0_20px_50px_rgba(139,94,60,0.2)]`}
      style={{ height: '480px' }}
    >
      {/* Image Container */}
      <div className="w-full h-full relative overflow-hidden">
        <img 
          src={item.img} 
          alt={item.title} 
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
        />
        {/* Animated Overlay */}
        <div 
          ref={overlayRef}
          className="absolute inset-0 bg-[#8B5E3C]/20 opacity-0 transition-opacity duration-300 flex items-center justify-center"
        >
          <span className="bg-white text-[#8B5E3C] px-6 py-2 rounded-full font-black text-xs tracking-widest uppercase shadow-xl transform translate-y-10 group-hover:translate-y-0 transition-transform duration-500">
            View Collection
          </span>
        </div>
      </div>

      {/* Caption Section */}
      <div className="w-full bg-white py-6 text-center">
        <h4 className="text-[#8B5E3C] font-black text-xs tracking-[0.3em] uppercase">
          {item.title}
        </h4>
        <div className="w-8 h-[2px] bg-[#F5E6D3] mx-auto mt-2 transition-all duration-500 group-hover:w-20 group-hover:bg-[#8B5E3C]"></div>
      </div>
    </div>
  );
};

const UniqueArticle = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);

  useEffect(() => {
    // Entrance Animations
    let ctx = gsap.context(() => {
      // Title Animation
      gsap.from(titleRef.current, {
        y: 50,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: titleRef.current,
          start: "top 90%",
        }
      });

      // Cards Animation (Staggered)
      gsap.from(".category-card", {
        y: 100,
        opacity: 0,
        duration: 1.5,
        stagger: 0.2,
        ease: "expo.out",
        scrollTrigger: {
          trigger: ".category-card",
          start: "top 85%",
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef} 
      className="min-h-screen bg-[#FDFBF9] py-28 px-6 md:px-12 overflow-hidden"
    >
      {/* Header Section */}
      <div ref={titleRef} className="text-center mb-24 relative">
        <span className="text-[#8B5E3C] font-bold tracking-[0.5em] text-[10px] uppercase block mb-4">
          Discover The Art
        </span>
        <h2 className="text-5xl md:text-6xl font-black text-gray-900 tracking-tighter uppercase italic">
          New <span className="text-[#8B5E3C]">Arrivals</span>
        </h2>
        <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-24 h-1 bg-[#F5E6D3]"></div>
      </div>

      {/* Masonry Grid Setup */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 max-w-7xl mx-auto items-start">
        {categories.map((item) => (
          <div key={item.id} className="category-card">
            <CategoryCard item={item} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default UniqueArticle;