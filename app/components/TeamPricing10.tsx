"use client";

import { motion } from "framer-motion";

export default function TeamPricing() {
  return (
    <section
      className="w-full flex flex-col items-center pt-16 pb-24"
      style={{ backgroundColor: "#DCE3F6" }} // same background
    >
      {/* ===== TITLE ===== */}
      <h1 className="text-2xl md:text-5xl font-extrabold text-center text-[#1d1d1d]">
        THE MORE, THE MERRIER
      </h1>

      <div className="mt-1">
       <img src="/WithCopost.jpg" alt="" style={{ backgroundColor: "#888888ff" }}/>
      </div>

      {/* ===== DECORATIONS (left star) ===== */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 3 }}
        className="absolute left-12 top-[40%]"
      >
        <svg width="45" height="45" viewBox="0 0 24 24" fill="black">
          <path d="M12 2L14 10H22L16 14L18 22L12 18L6 22L8 14L2 10H10L12 2Z" />
        </svg>
      </motion.div>

      {/* ===== DECORATIONS (right star) ===== */}
      <motion.div
        animate={{ y: [0, 12, 0] }}
        transition={{ repeat: Infinity, duration: 2.4 }}
        className="absolute right-28 top-[45%]"
      >
        <svg width="38" height="38" viewBox="0 0 24 24" fill="black">
          <path d="M12 2L14 10H22L16 14L18 22L12 18L6 22L8 14L2 10H10L12 2Z" />
        </svg>
      </motion.div>

      {/* ===== CARD CONTAINER ===== */}
      <div className="relative mt-10">
        {/* BACK SHAPE  */}
        <img width={550} src="/Team150.jpg" alt=""  style={{ backgroundColor: "#DCE3F6" }} />

        {/* MOST POPULAR RIBBON */}
         <img width={100} src="/moreblack.jpg" alt=""  className="relative left-[720px] bottom-100 w-20 bg-[#DCE3F6]" />

        {/* ===== PRICING CARD ===== */}

        {/* <img src="/moreblack1.jpg" alt=""  className="relative left-[0px] right-40 bottom-100 top-0 w-20 "/> */}
        
      </div>
    </section>
  );
}
