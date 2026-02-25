import React from "react";
import Image, { StaticImageData } from "next/image";

import counticon from "public/conutIcon1.png";
import counticon2 from "public/count2.png";
import counticon3 from "public/count3.png";
import count from "public/count.png";

type StatItem = {
  icon: StaticImageData;
  value: string;
  label: string;
};

const stats: StatItem[] = [
  { icon: counticon, value: "2,245,341", label: "Members" },
  { icon: count, value: "46,328", label: "Clubs" },
  { icon: counticon2, value: "828,867", label: "Event Bookings" },
  { icon: counticon3, value: "1,926,436", label: "Payments" },
];

const Achievements: React.FC = () => {
  return (
    <section className="py-10 sm:py-14 bg-[#F5F7FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          
          {/* heading content */}
          <div className="text-center lg:text-left">
            <h2 className="text-h2 sm:text-3xl lg:text-[36px] text-[#4D4D4D] leading-tight">
              Helping a local
              <br className="hidden sm:block" />
              <span className="text-[#4CAF4F]"> business reinvent itself</span>
            </h2>

            <p className="mt-3 body-regular sm:text-base text-[#18191F]">
              We reached here with our hard work and dedication
            </p>
          </div>

          {/* achievements */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {stats.map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-4 justify-center lg:justify-start"
              >
                <Image
                  src={item.icon}
                  width={48}
                  height={48}
                  alt={item.label}
                  className="object-contain"
                />

                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#4D4D4D]">
                    {item.value}
                  </h3>
                  <p className="text-sm sm:text-base text-[#717171]">
                    {item.label}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Achievements;