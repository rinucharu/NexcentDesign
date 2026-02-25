import React from "react";
import Image from "next/image";
import image from "public/cusyomerimage.png";
import icon from "public/Vector.png";
import icon1 from "public/Vector (1).png";
import icon2 from "public/Vector2.png";
import icon3 from "public/Vector3.png";
import icon4 from "public/Vector (4).png";
import icon5 from "public/Vector5.png";
import { MoveRight } from "lucide-react";

const Customer = () => {
  return (
    <section className="py-10 sm:py-14 bg-[#F5F7FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-[4fr_8fr] gap-10 lg:gap-16 items-center">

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

          {/* content */}
          <div className="flex flex-col gap-5 text-center md:text-left">

            <p className="body-medium text-start sm:text-base text-[#717171] leading-relaxed">
              Maecenas dignissim justo eget nulla rutrum molestie. Maecenas
              lobortis sem dui, vel rutrum risus tincidunt ullamcorper. Proin eu
              enim metus. Vivamus sed libero ornare, tristique quam in, gravida
              enim. Nullam ut molestie arcu, at hendrerit elit. Morbi laoreet
              elit at ligula molestie, nec molestie mi blandit. Suspendisse
              cursus tellus sed augue ultrices, quis tristique nulla sodales.
              Suspendisse eget lorem eu turpis vestibulum pretium. Suspendisse
              potenti. Quisque malesuada enim sapien, vitae placerat ante
              feugiat eget. Quisque vulputate odio neque, eget efficitur libero
              condimentum id. Curabitur id nibh id sem dignissim finibus ac sit
              amet magna.
            </p>

            <h4 className="text-h4  text-[#4CAF4F]">
              Tim Smith
            </h4>

            <p className="body-regular text-[#89939E]">
              British Dragon Boat Racing Association
            </p>

            {/* logos + CTA row */}
            <div className="flex flex-col sm:flex-row items-center sm:items-center gap-6 pt-3">

              {/* logos group */}
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-16.25">
                <Image src={icon} width={40} height={28} alt="icon" />
                <Image src={icon1} width={40} height={28} alt="icon" />
                <Image src={icon2} width={40} height={28} alt="icon" />
                <Image src={icon3} width={40} height={28} alt="icon" />
                <Image src={icon4} width={40} height={28} alt="icon" />
                <Image src={icon5} width={40} height={28} alt="icon" />
              </div>

              {/* CTA */}
              <button className="inline-flex items-center gap-2 text-[#4CAF4F] font-semibold hover:underline whitespace-nowrap">
                Meet all customers
                <MoveRight size={18} />
              </button>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Customer;