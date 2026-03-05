"use client";

export default function PlanYourContent() {
  return (
    <section
      className="relative w-full py-20 px-8 flex items-center justify-center"
      style={{ backgroundColor: "#f7f3ef" }} // same cream background
    >
      {/* Blue SVG background RIGHT SIDE */}
    {/* <img src="/Playblueimage.jpg" alt=""   className="relative left-[80px] top-60" /> */}

      {/* Content Wrapper */}
      <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* LEFT CONTENT */}
        <div className="z-10 relative left-20 " >
          {/* Icon */}
          <div className="mb-6 relative fixed">
            <img width={80}
              src="/plainimage.jpg" // → Replace with your icon
              alt="Calendar"
              className="w-38"
            />
          </div>

          {/* Title */}
          <h2 className="text-3xl font-extrabold text-black leading-snug">
            PLAN YOUR <br />
            TEAM'S{" "}
            <span className="text-[#5d8aff]">CONTENT</span>
          </h2>

          {/* Subtitle */}
        <p className="font-sans text-[16px] font-normal leading-normal text-black mt-6 pr-10 tracking-[0.4px]">
  Import all your LinkedIn content strategy for all your teammates on
  a single interface.
</p>

          {/* Checklist */}
         <ul className="mt-8 space-y-4 font-sans text-[16px] font-normal leading-normal text-black">
  <li className="flex items-start gap-3">
    <span className="text-[#5d8aff] text-[20px]">✔</span>
    Previsualize all your team upcoming posts
  </li>

  <li className="flex items-start gap-3">
    <span className="text-[#5d8aff] text-[20px]">✔</span>
    Balance your employee advocacy strategy
  </li>

  <li className="flex items-start gap-3">
    <span className="text-[#5d8aff] text-[20px]">✔</span>
    Custom your interface according to your brand
  </li>
</ul>

         <img width={180} src="/Playblueimage.jpg" alt=""  className="relative  bottom-98 left-240"/>

        </div>

        {/* RIGHT STICKY IMAGE CARD */}
        <div className="sticky top-24 z-10">
  <div className="rounded-3xl shadow-xl w-half overflow-hidden">
    <img
      src="/Planyourimage.jpg"
      alt="Dashboard"
      className="w-full h-auto rounded-3xl"
    />
  </div>
</div>

      </div>
    </section>
  );
}
