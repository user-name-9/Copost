"use client";

export default function HighlightRibbon() {
  return (
    <section
      className="flex flex-col items-center justify-center px-6 py-24"
      style={{ backgroundColor: "#f7f3ef" }} // same as screenshot
    >
      {/* ROW 1 */}
      <div className="text-center flex-row block">
      

        <img width={900} src="/trueimage.jpg" alt=""  className="relative  top-8" />

        {/* SUBTEXT */}
        <p className="text-gray-700 text-1xl font-normal mt-16 tracking-[1px]">
          Launch your employee advocacy program with copost.
        </p>
      </div>
    </section>
  );
}
