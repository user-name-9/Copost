"use client";

import { motion } from "framer-motion";

export default function ApprovedSection() {
  return (
    <section className="w-full h-screen  bg-[#F7F3EE] flex flex-col items-center justify-center px-6 overflow-hidden">

      {/* ========== Floating Decorative Icons (left & right) ========== */}
       <img width={150} src="/redstar.jpg" alt=""  className="relative left-[-400px] right-20 top-45" />
     

     <img src="/bluestar.jpg" alt=""  className="relative left-[300px]"/>

      {/* ======================= TITLE ======================= */}
      <div className="text-center mb-30">
        <h2 className="text-4xl font-extrabold text-[#1A1A1A]">
          LINKEDIN{" "}
          <span className="bg-[#FF5C5C] text-white px-3 py-1 rounded-lg">
            APPROVED
          </span>
        </h2>

        <h3 className="text-4xl font-extrabold text-[#1A1A1A] mt-2">
          COPOST
        </h3>
      </div>

      {/* ======================= ICON BOXES ======================= */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-12 max-w-6xl text-center">

        {/* ITEM 1 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center"
        >
          <motion.img
            src="/Appvedimag1.jpg"
            className="w-40 mb-4"
            // animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          />
          <h4 className="text-2xl font-extrabold">LINKEDIN VERIFIED</h4>
        <p className="font-karla text-base leading-6 font-normal text-[#6F6B6B] max-w-xs mt-2">
  We are LinkedIn company Verified, copost is safe for your LinkedIn account and reach.
</p>

        </motion.div>

        {/* ITEM 2 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col items-center"
        >
          <motion.img
            src="/Approvedimage2.jpg"
            className="w-40 mb-4"
            // animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3.5, repeat: Infinity }}
          />
          <h4 className="text-2xl font-extrabold">LOGIN WITH LINKEDIN</h4>
          <p className="text-gray-600 max-w-xs mt-2">
            We do not store passwords, and you don't need to request passwords from collaborators.
          </p>
        </motion.div>

        {/* ITEM 3 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col items-center relative bottom-6"
        >
          <motion.img
            src="/Apporvedimage3.jpg"
            className="w-35 mb-4"
            // animate={{ y: [0, -8, 0] }}
            // transition={{ duration: 4, repeat: Infinity }}
          />
          <h4 className="text-2xl font-extrabold ">ACCOUNT AND REACH</h4>
          <p className="text-gray-700 max-w-xs mt-2">
            Zero risk, all posts and comments are directly posted through the official LinkedIn API.
          </p>
        </motion.div>

      </div>
    </section>
  );
}
