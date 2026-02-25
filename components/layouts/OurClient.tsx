import Image, { StaticImageData } from "next/image";
import React from "react";

import icon from "public/Vector.png";
import icon1 from "public/Vector (1).png";
import icon2 from "public/Vector2.png";
import icon3 from "public/Vector3.png";
import icon4 from "public/Vector (4).png";
import icon5 from "public/Vector5.png";

const OurClient: React.FC = () => {
  const clients: StaticImageData[] = [
    icon,
    icon1,
    icon2,
    icon3,
    icon4,
    icon5,
    icon2,
  ];

  return (
    <section className="py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* heading */}
        <div className="text-center">
          <h2 className="text-[#4D4D4D] text-h2 text-2xl sm:text-3xl lg:text-[36px] font-semibold">
            Our Clients
          </h2>
        </div>

        {/* text */}
        <div className="text-center mt-2">
          <p className="text-[#717171] body-regular text-sm sm:text-base">
            We have been working with some Fortune 500+ clients
          </p>
        </div>

        {/* icons */}
        <div className="mt-8 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-7 gap-6 items-center justify-items-center">
          {clients.map((item: StaticImageData, index: number) => (
            <Image
              key={index}
              src={item}
              width={48}
              height={48}
              alt={`client-${index}`}
              className="w-10 h-10 sm:w-12 sm:h-12 object-contain"
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurClient;