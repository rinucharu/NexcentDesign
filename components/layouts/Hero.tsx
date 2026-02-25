import React from "react";
import Image from "next/image";
import hero from "public/Illustration.png";

const Hero = () => {
  return (
    <section className="w-full bg-[#F5F7FA]/80">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-24">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-10 lg:gap-16">
          {/* LEFT CONTENT */}
          <div className="w-full max-w-xl">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[56px] font-semibold leading-tight text-[#000000]">
              Lessons and insights
              <br />
              <span className="text-primary">from 8 years</span>
            </h1>

            <p className="mt-5 text-[#717171] text-base leading-relaxed max-w-md">
              Where to grow your business as a photographer site or social
              media?
            </p>

            <button className="mt-7 bg-primary text-white btn">Register</button>
          </div>

          {/* RIGHT IMAGE */}
          <div className="w-full max-w-[391px]">
            <Image
              src={hero}
              alt="Hero illustration"
              priority
              className="w-full h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
