import React from "react";
import Image from "next/image";
import image from "public/pana.png";
import { Button } from "../ui/button";

const Calender = () => {
  return (
    <section className="py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12.25 lg:gap-16 items-center">
          {/* image */}
          <div className="flex justify-center md:justify-start">
            <Image
              src={image}
              alt="Unlock features illustration"
              width={441}
              height={328}
              className="w-full max-w-md h-auto object-contain"
              priority
            />
          </div>

          {/* text content */}
          <div className="flex flex-col gap-5 text-center md:text-left">
            <h2 className="text-h2  sm:text-3xl lg:text-[36px] text-[#4D4D4D]">
              How to design your site footer like{" "}
              {/* <br className="hidden sm:block" /> */}
              we did
            </h2>

            <p className="body-regular sm:text-base text-[#717171] leading-relaxed">
              Donec a eros justo. Fusce egestas tristique ultrices. Nam tempor,
              augue nec tincidunt molestie, massa nunc varius arcu, at
              scelerisque elit erat a magna. Donec quis erat at libero ultrices
              mollis. In hac habitasse platea dictumst. Vivamus vehicula leo
              dui, at porta nisi facilisis finibus. In euismod augue vitae nisi
              ultricies, non aliquet urna tincidunt. Integer in nisi eget nulla
              commodo faucibus efficitur quis massa. Praesent felis est, finibus
              et nisi ac, hendrerit venenatis libero. Donec consectetur faucibus
              ipsum id gravida.
            </p>

            <div className="mt-8">
              <button className="btn body-medium text-white bg-primary">Learn More</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Calender;
