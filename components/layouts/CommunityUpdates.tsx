import Image from "next/image";
import React from "react";
import image from "public/bgimage.png";
import image2 from "public/image 19.png";
import image3 from "public/image 20.png";
import { Card, CardContent } from "../ui/card";
import { MoveRight } from "lucide-react";

const CommunityUpdates = () => {
  return (
    <section className="py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* text-centent */}
        <div className=" text-center">
          <h2
            className=" text-[#4D4D4D] text-h2"
           
          >
            Caring is the new marketing
          </h2>
          <p
            className=" text-[#717171] body-regular mt-2 "
            
          >
            The Nexcent blog is the best place to read about the latest
            membership insights, <br /> trends and more. See who's joining the
            community, read about how our community <br /> are increasing their
            membership income and lot's more.​
          </p>
        </div>

        {/* card-content */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-28 gap-x-8 justify-items-center">
          <div className="relative w-full max-w-[368px] h-[286px] mx-auto">
            {/* image */}
            <div className="relative w-full h-[286px] rounded-lg overflow-hidden">
              <Image
                src={image}
                alt="community image"
                fill
                className="w-full h-full object-cover rounded-lg"
              />
            </div>

            {/* overlay card */}
            <Card className="absolute p-4 bg-[#F5F7FA] w-[90%] max-w-[317px] min-h-[176px] -bottom-20 left-1/2 -translate-x-1/2 shadow-xl shadow-[#ABBED166] flex items-center">
              <CardContent className="text-center p-4 sm:p-5">
                {" "}
                <h4
                  className=" text-h4 text-[#717171] break-words"
                 
                >
                  Creating Streamlined Safeguarding Processes with OneRen
                </h4>
                <h4
                 
                  className="mt-4 inline-flex items-center gap-3 text-[#4CAF4F] text-h4 hover:underline whitespace-nowrap"
                >
                  Readmore
                  <MoveRight size={15} />
                </h4>
              </CardContent>
            </Card>
          </div>

          <div className="relative w-full max-w-[368px] h-[286px] mx-auto">
            {/* image */}
            <div className="relative w-full h-[286px] rounded-lg overflow-hidden">
              <Image
                src={image2}
                alt="community image"
                fill
                className="w-full h-full object-cover rounded-lg"
              />
            </div>

            {/* overlay card */}
            <Card className="absolute p-4 bg-[#F5F7FA] w-[90%] max-w-[317px] min-h-[176px] shadow-[#ABBED166] -bottom-20 left-1/2 -translate-x-1/2 shadow-xl flex items-center">
              <CardContent className="text-center p-4 sm:p-5">
                {" "}
                <h4
                  className=" text-h4 text-[#717171]  break-words"
               
                >
                 What are your safeguarding responsibilities and how can you manage them?
                </h4>
                <h4
                 
                  className="mt-4 inline-flex items-center gap-3 text-[#4CAF4F] text-h4 hover:underline whitespace-nowrap"
                >
                  Readmore
                  <MoveRight size={15} />
                </h4>
              </CardContent>
            </Card>
          </div>


           <div className="relative w-full max-w-[368px] h-[286px] mx-auto">
            {/* image */}
            <div className="relative w-full h-[286px] rounded-lg overflow-hidden">
              <Image
                src={image3}
                alt="community image"
                fill
                className="w-full h-full object-cover rounded-lg"
              />
            </div>

            {/* overlay card */}
            <Card className="absolute p-4 bg-[#F5F7FA] w-[90%] max-w-[317px] min-h-[176px] -bottom-20 left-1/2 -translate-x-1/2 shadow-[#ABBED166] shadow-xl flex items-center">
              <CardContent className="text-center p-4 sm:p-5">
                {" "}
                <h4
                  className="text-h4 text-[#717171] break-words"
                
                >
                Revamping the Membership Model with Triathlon Australia
                </h4>
                <h4
                 
                  className="mt-4 inline-flex items-center gap-3 text-[#4CAF4F] text-h4 hover:underline whitespace-nowrap"
                >
                  Readmore
                  <MoveRight size={15} />
                </h4>
              </CardContent>
            </Card>
          </div>

        </div>

        {/* space for card overlap */}
        <div className="h-24"></div>
      </div>
    </section>
  );
};

export default CommunityUpdates;
