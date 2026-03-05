"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function FaqSection() {
  return (
    <section
      className="w-full flex justify-center px-6 py-50"
      style={{ backgroundColor: "#F9F5F2" }} // same background as image
    >
      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-10">
        
        {/* LEFT SIDE — TITLE + ARROW ANIMATION + IMAGE */}
        <div className="flex flex-col gap-10 relative left-20">

          {/* Title */}
          <h2 className="text-3xl md:text-3xl font-extrabold leading-snug text-[#1b1b1b]">
            FREQUENTLY ASKED <br /> QUESTIONS
          </h2>

          {/* Animated Arrow SVG */}
         <img width={90} src="/Handflower.jpg" alt=""  className="relative left-[-100px] bottom-70 right-80" />



         <img   width={90} src="/Blackarrow.jpg" alt="" className="relative left-[180px] bottom-25 right-80"/>
        </div>

        {/* RIGHT SIDE — FAQ LIST */}
        <div className="flex flex-col gap-4 relative right-20">

          <FaqItem question="Is there a limit on the number of members for the tool?" />
          <FaqItem question="Does using this tool put my account at risk?" />
          <FaqItem question="Do I need my collaborators' passwords to use the tool?" />
          <FaqItem question="What is employee advocacy?" />
          <FaqItem question="How does the Collaborative Employee Advocacy Tool on LinkedIn work precisely?" />
          <FaqItem question="Does the tool offer content scheduling features?" />
          <FaqItem question="Can the tool measure the impact of employee advocacy actions?" />
          <FaqItem question="Does the tool provide resources or specific content for employees to share?" />

        </div>
      </div>
    </section>
  );
}

/* FAQ ITEM COMPONENT */
function FaqItem({ question }: { question: string }) {
  return (
    <div className="flex justify-between items-center border-gray-300 pb-4">
    <p className="font-karla text-base leading-6 font-bold text-[#252424]">
  {question}
</p>

      <span className="text-3xl font-900 text-[#6F6B6B]">+</span>
    </div>
  );
}
