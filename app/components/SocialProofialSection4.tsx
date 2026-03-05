"use client";

import { motion } from "framer-motion";

export default function WinTogetherSection() {
  return (
    <section
      className="relative w-full flex items-center justify-center  py-30 px-[-0] overflow-hidden"
      style={{ backgroundColor: "#F7F3EF" }}
    >
      {/* ================= FLOATING SVGS ================= */}

      {/* Blue oval with zigzag - top left */}
         <img
  width={190} height={100}
  src="/Togetherblueimage.jpg"
  alt=""
  className="relative left-[60px] bottom-40"
/>

      {/* Lightning bolt - top center */}
    <img
  src="/togetherimage.jpg"
  alt=""
  style={{ position: "relative", left: "440px",right:"90px", bottom:"220px",marginTop:"0px" }}
/>


      {/* Quote marks - right side */}
     <img src="/Togethersmallblue.jpg" alt=""   className="relative left-[680px] top-30"/>

      {/* Target circle - bottom left */}
      <img  width={60} src="/TogetherRedimage.jpg" alt=""  className="relative left-[-300px] right-[180] top-45" />

      {/* ================= CONTENT ================= */}

      <div className="relative z-10 max-w-6xl w-full px-8 mx-auto relative right-60">
        <div className="flex items-start justify-between gap-16">
          {/* Left Side - Image */}
          <div className="flex-shrink-0 mt-80 relative left-2 right-10 top-0 bottom-8">
            <img
              src="/Mostimage.jpg"
              width={160}
              height={160}
              className="rounded-2xl "
              alt="founder"
            />
          </div>

          {/* Right Side - Content */}
          <div className="flex-1 max-w-3xl">
            {/* Title */}
            <div className="mb-62">
              <div className="flex items-center gap-4 mb-8">
                <span className="text-4xl font-black tracking-tight relative right-20">WE'LL WIN</span>/
                <span className="relative inline-block">
                  <span className="absolute inset-0  rounded-lg transform rotate-1" />
                  <span className="relative z-10 text-white right-28 px-0 py-2 text-4xl font-black tracking-tight inline-block">
                   <img src="/Togatherimage1.jpg" alt="" />
                  </span>
                </span>
              </div>
              
              {/* Lightning centered below title */}
             
            </div>

            {/* Main text */}
           <p className="font-['Karla'] text-[21px] font-bold leading-[36px] text-[#252424] mb-6 tracking-[-0px]">
  Most founders haven't yet realized that they'll make 10x more sales if their team posts as much as they do.
</p>


            {/* LinkedIn Followers */}
            <div className="mb-10 mt-[-9]">
              <p className="text-2xl font-extrabold text-[#5B7CFA] tracking-[0.8px]">
                +13K FOLLOWERS ON LINKEDIN
              </p>
            </div>

            {/* Author Info */}
            <div className="flex items-center gap-6  mb-56 mt-2 ">
              <span className="text-1xl font-medium text-gray-900 tracking-[1px] ">Sylvain Nguyen</span>
              <span className="text-[#5B7CFA] font-bold text-2xl">•</span>
              
              {/* copost logo */}
              <div className="flex items-center gap-2">
               <img height={10} width={30} src="/Headerimage6.jpg" alt="" />
                <span className="text-2xl font-medium text-gray-700 tracking-[1px]">copost</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}