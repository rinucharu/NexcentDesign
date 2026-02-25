import React from "react";
import Image from "next/image";
import image from "public/unlock.png";
import { Button } from "../ui/button";

const Unlock: React.FC = () => {
  return (
    <section className="py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-center">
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
            <h2 className="font-semibold text-2xl sm:text-3xl lg:text-[36px] text-[#4D4D4D] leading-tight ">
              The unseen of spending three
              <br className="hidden sm:block" />
              years at Pixelgrade
            </h2>

            <p className="body-regular sm:text-base text-[#717171] leading-relaxed mb-8">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sit
              amet justo ipsum. Sed accumsan quam vitae est varius fringilla.
              Pellentesque placerat vestibulum lorem sed porta. Nullam mattis
              tristique iaculis. Nullam pulvinar sit amet risus pretium auctor.
              Etiam quis massa pulvinar, aliquam quam vitae, tempus sem. Donec
              elementum pulvinar odio.
            </p>

            <div>
              <button className="btn bg-primary body-medium text-white">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Unlock;
