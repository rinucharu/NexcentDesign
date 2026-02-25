import React from "react";
import { Card, CardContent } from "../ui/card";
import Image, { StaticImageData } from "next/image";

import communityIcon1 from "public/community1.png";
import communityIcon2 from "public/community2.png";
import communityIcon3 from "public/community3.png";

type CommunityItem = {
  title: string;
  description: string;
  icon: StaticImageData;
};

const communityData: CommunityItem[] = [
  {
    title: "Membership Organisations",
    description:
      "Our membership management software provides full automation of membership renewals and payments",
    icon: communityIcon1,
  },
  {
    title: "National Associations",
    description:
      "Our membership management software provides full automation of membership renewals and payments",
    icon: communityIcon2,
  },
  {
    title: "Clubs And Groups",
    description:
      "Our membership management software provides full automation of membership renewals and payments",
    icon: communityIcon3,
  },
];

const Community: React.FC = () => {
  return (
    <section className="py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* heading */}
        <div className="text-center">
          <h2 className="text-[#4D4D4D] text-h2  sm:text-3xl lg:text-[36px]">
            Manage your entire community
            <br className="hidden sm:block" />
            in a single system
          </h2>

          <p className="mt-3 body-regular text-[#717171]  sm:text-base">
            Who is Nextcent suitable for?
          </p>
        </div>

        {/* cards */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-32 gap-8">
          {communityData.map((item, index) => (
            <Card
              key={index}
              className=" border-0 shadow-sm hover:shadow-md transition p-8 rounded-xl "
            >
              <CardContent className="flex flex-col items-center text-center gap-4">
                <div className="relative">
                  {" "}
                  <div
                    className=" flex items-center justify-center bg-[#E8F5E9]/75 absolute  z-0  "
                    style={{
                      borderRadius: "18px 5px 10px 5px",
                      width: "50px",
                      height: "49px",
                      left: "15px",
                      top: "7px",
                    }}
                  >
                    {" "}
                  </div>
                  <Image
                    src={item.icon}
                    alt={item.title}
                    width={48}
                    height={48}
                    className="object-contain"
                  />
                </div>

                <div className="">
                  <h3 className="text-h3 sm:text-2xl text-[#4D4D4D]">
                    {item.title}
                  </h3>
                </div>

                <div className="">
                  <p className=" text-[#717171] body-regular leading-relaxed max-w-60">
                    {item.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Community;
