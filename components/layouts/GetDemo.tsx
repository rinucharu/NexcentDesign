import { MoveRight } from "lucide-react";
import React from "react";

const GetDemo = () => {
  return (
    <section className="py-10 sm:py-14 bg-[#F5F7FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center flex flex-col items-center gap-6">
          
          <h1
            className="text-[32px] sm:text-[40px] md:text-[52px] lg:text-[64px] text-[#263238] font-semibold leading-tight"
            style={{ fontWeight: "600" }}
          >
            Pellentesque suscipit <br /> fringilla libero eu.
          </h1>

          <button
            className="inline-flex items-center justify-center text-white body-medium gap-2 bg-primary whitespace-nowrap"
            style={{ padding: "14px 32px", borderRadius: "4px" }}
          >
            Get Deme
            <MoveRight size={18} />
          </button>

        </div>
      </div>
    </section>
  );
};

export default GetDemo;