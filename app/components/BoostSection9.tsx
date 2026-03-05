"use client";

import { motion } from "framer-motion";

export default function BoostSection() {
  return (
    <div className="w-full h-screen bg-[#f7f5f3] flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-xl px-10 relative right-65"
      >
        {/* Icon */}
        <div className="mb-6">
          <img src="/Boostimage.jpg" alt="boost icon" className="w-50 h-30" />
        </div>

        {/* Headings */}
        <h1 className="text-3xl font-extrabold text-black leading-tight">
          BOOST WITH ALL YOUR
        </h1>
        <h1 className="text-2xl font-extrabold text-[#5b82ff] mb-6">
          FOLLOWERS COMBINED
        </h1>

        {/* Paragraph */}
        <p className="font-sans text-[16px] font-normal leading-normal text-black mt-[6] pr-10 tracking-[0.4px] relative bottom-2">
          Enhance the power of employee advocacy strategy to make your business grow.
        </p>

        {/* Bullet Points */}
        <ul className="space-y-2 text-gray-700 mt-6 text-1xl">
          {/* Line 1 */}
          <li className="flex gap-2 items-start">
            <TickIcon />
            Get 10x the reach of your competitors
          </li>

          {/* Line 2 */}
          <li className="flex gap-2 items-start">
            <TickIcon />
            Build the visibility of your company
          </li>

          {/* Line 3 */}
          <li className="flex gap-2 items-start">
            <TickIcon />
            Promote your company’s team spirit
          </li>
        </ul>
      </motion.div>
    </div>
  );
}

/* === TICK ICON COMPONENT (Exact Same Style as Your Image) === */
function TickIcon() {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 50 50"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="min-w-[32px]"
    >
      {/* Tick */}
      <path
        d="M12 26 L20 34 L38 16"
        stroke="#5b82ff"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Decorative Lines */}
      {/* <path
        d="M10 14 C14 12 18 12 22 14"
        stroke="#5b82ff"
        strokeWidth="3"
        strokeLinecap="round"
      /> */}
      {/* <path
        d="M8 20 C14 18 20 18 26 20"
        stroke="#5b82ff"
        strokeWidth="3"
        strokeLinecap="round"
      /> */}
      {/* <path
        d="M6 26 C14 24 22 24 30 26"
        stroke="#5b82ff"
        strokeWidth="3"
        strokeLinecap="round"
      /> */}
    </svg>
  );
}
