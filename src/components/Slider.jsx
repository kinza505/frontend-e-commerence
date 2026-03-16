import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";


// UniqueArticle

import img1 from "../assets/boy-1.jpg";
import img2 from "../assets/kd-7grl.jpg";
import img3 from "../assets/e-grl1.jpg";
import img4 from "../assets/img21.jpg";
import img5 from "../assets/img20.jpg";

const slides = [
  { url: img1, title: "Handmade Braslate for Girls" },
  { url: img2, title: "Handmade Hair Pins" },
  { url: img3, title: "Handmade Earrings" },
  { url: img4, title: "Handmade Braslates and necklaces for Boys" },
  { url: img5, title: "Handmade Hair Accessories" }
];

const Slider = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full h-screen overflow-hidden mt-[-6rem] bg-black top-26">
      <AnimatePresence initial={false}>
        <motion.div
          key={index}
          // Horizontal X-axis Movement
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "-100%" }}
          transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1] }}
          className="absolute inset-0 w-full h-full"
        >
          {/* Background Image with Zoom Effect */}
          <motion.img
            src={slides[index].url}
            alt={slides[index].title}
            className="w-full h-full object-cover"
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 6, ease: "easeOut" }}
          />

          {/* Cinematic Dark Overlay */}
          <div className="absolute inset-0 bg-black/40 shadow-[inset_0_0_100px_rgba(0,0,0,0.3)]"></div>

          {/* Text Content - Positioned Slightly Lower */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center z-10 px-6 pt-32 md:pt-48">
            <motion.h1
              initial={{ y: 40, opacity: 0, filter: "blur(10px)" }}
              animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-white text-4xl md:text-6xl lg:text-7xl font-bold max-w-5xl tracking-tight leading-tight"
            >
              {slides[index].title}
            </motion.h1>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Vertical Indicators on the Right Side */}
      <div className="absolute right-6 md:right-10 top-1/2 -translate-y-1/2 flex flex-col items-center gap-5 z-20">
        {slides.map((_, i) => (
          <div
            key={i}
            onClick={() => setIndex(i)}
            className={`relative w-[3px] rounded-full cursor-pointer overflow-hidden transition-all duration-500 bg-white/20 ${
              i === index ? "h-16" : "h-8 hover:bg-white/40"
            }`}
          >
            {/* Vertical Progress Fill */}
            {i === index && (
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: "100%" }}
                transition={{ duration: 5, ease: "linear" }}
                className="absolute top-0 left-0 w-full bg-orange-500"
              />
            )}
          </div>
        ))}
      </div>

    </div>
  );
};

export default Slider;