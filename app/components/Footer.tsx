"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer
      className="w-full"
      style={{
        backgroundColor: "#f7f3ef", // same background color
        paddingTop: "100px",
        paddingBottom: "80px",
      }}
    >
      {/* TOP SECTION */}
      <div className="max-w-2xl mx-auto flex flex-col md:flex-row justify-between px-6">
        
        {/* LOGO + SVG ANIMATION */}
      <div className="flex flex-col gap-2" className="relative  right-12">
  
  {/* TOP ROW — SVG + LOGO INLINE */}
  <div className="flex items-center gap-2" >
      
         <img width={25} src="/Headerimage6.jpg" alt="" />

    <h2 className="text-lg font-semibold tracking-wide text-[#252424]">
      copost
    </h2>
  </div>

  {/* DESCRIPTION BELOW */}
  <p className="text-gray-700 w-60 leading-relaxed text-sm mt-4 tracking-wide">
    Find all your LinkedIn content in one place.
  </p>
</div>


        {/* PRODUCT */}
        <div className="mt-20 md:mt-2 gap-14"   className="relative  right-1">
          <h3 className="font-semibold mb-3 tracking-wide">Product</h3>
          <ul className="space-y-2 text-gray-700 text-sm tracking-wide">
            <li>Pricing</li>
            <li>Demo</li>
          </ul>
        </div>

        {/* RESSOURCES */}
        <div className="mt-10 md:mt-2 gap-14"    className="relative  left-10">
          <h3 className="font-semibold mb-3 gap-14 tracking-wide">Ressources</h3>
          <ul className="space-y-2 text-gray-700 text-sm tracking-wide">
            <li>Blog</li>
            <li>Simulator</li>
            <li>Newsletter</li>
          </ul>
        </div>

        {/* SOCIAL */}
        <div className="mt-10 md:mt-2"  className="relative  left-16">
          <h3 className="font-semibold mb-3 tracking-wide">Social</h3>
          <ul className="space-y-2 text-gray-700 text-sm tracking-wide">
            <li>LinkedIn</li>
            <li>Discord</li>
          </ul>
        </div>
      </div>

      {/* DIVIDER */}
      <div className="max-w-3xl mx-auto border-t mt-10 border-gray-300 opacity-10"></div>

      {/* BOTTOM COPYRIGHT */}
      <div className="max-w-2xl mx-auto flex flex-col md:flex-row justify-between tracking-wide items-center mt-4 px-6 text-sm text-gray-700 relative  left-28">
        <p>© sakod. 2024 — All rights reserved.</p>

        <div className="flex gap-6 mt-2 md:mt-0" className="relative  right-54">
         <span className="mr-4 cursor-pointer font-sans text-1xs font-normal leading-normal text-black tracking-wide">
  Terms
</span>
<span className="cursor-pointer font-sans text-1xs font-normal leading-normal text-black">
  Legal notice
</span>

        </div>
      </div>
    </footer>
  );
}
