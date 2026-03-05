"use client";

export default function CreateContentSection() {
  return (
    <section
      className="relative w-full py-24 px-8 overflow-hidden"
      style={{ backgroundColor: "#faf6f2" }} // SAME BG COLOR
    >
      {/* RIGHT FLOATING ANIMATION SHAPE */}
      <div className="absolute right-[-70] top-50  h-80 w-[150px] hidden md:block">
       

      <img
  width={150}
  height={40}
  src="/Createteamimage.jpg"
  alt=""
  style={{ position: "relative", right: "70px" }}
/>

      </div>

      {/* FLEX GRID */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative left-20 z-10">

        {/* LEFT TEXT CONTENT */}
        <div>
          {/* ICON */}
          <img
            src="/Creativeimage.jpg" // replace icon
            className="w-45 mb-6"
            alt="Create icon"
          />

          {/* TITLE */}
          <h2 className="text-3xl font-extrabold text-[#111] leading-tight">
            CREATE CONTENT <br />
            <span className="text-[#ff6a6a]">FOR ALL</span> YOUR TEAM
          </h2>

          {/* SUBTEXT */}
          <p className="font-sans text-[16px] font-normal leading-normal text-black mt-6 pr-10 tracking-[0.6px]">
            Manage all your collaborators accounts from a single interface.
          </p>

          {/* CHECKLIST */}
          <ul className="mt-6 space-y-2 text-gray-800 text-1xl">
            <li className="flex gap-3">
              <span className="text-[#ff6a6a] text-[20px]">✔</span>
              Let AI enhance your content
            </li>
            <li className="flex gap-3">
              <span className="text-[#ff6a6a] text-[20px]">✔</span>
              Preview post style integrate
            </li>
            <li className="flex gap-3">
              <span className="text-[#ff6a6a] text-[20px]">✔</span>
              Collaborative editing in real time
            </li>
          </ul>
        </div>

        {/* RIGHT SIDE STICKY IMAGE */}
        <div className="sticky top-24">
          <div className="rounded-3xl shadow-2xl bg-white overflow-hidden">
           
          </div>
        </div>

      </div>

      {/* ANIMATION KEYFRAMES */}
      <style jsx>{`
        @keyframes slowFloat {
          0% { transform: translateY(0px); }
          50% { transform: translateY(20px); }
          100% { transform: translateY(0px); }
        }
        .animate-slowFloat {
          animation: slowFloat 6s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}
