import Image from "next/image";
import React from "react";
import footerlogo from "public/Logo.png";
import { Send } from "lucide-react";
import { FaYoutube,FaTwitter,FaDribbble ,FaInstagram   } from "react-icons/fa";
import GetDemo from "./GetDemo";

const Footer = () => {
  return (

    <> <GetDemo/>
    <section className="py-10 sm:py-14 bg-[#263238]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* MAIN GRID */}
        <div className="grid gap-12 lg:grid-cols-2 items-start">
          {/* logo section */}
          <div className="flex flex-col items-start gap-8">
            <Image src={footerlogo} alt="footer logo" />

            <div className="text-white">
              <p className="body-regular">
                Copyright © 2020 Nexcent ltd. <br /> All rights reserved
              </p>
            </div>

            <div className="flex gap-3">
              <FaInstagram
                size={40}
                className="text-white bg-gray-700 rounded-full p-2"
              />
              <FaDribbble 
                size={40}
                className="text-white bg-gray-700 rounded-full p-2"
              />
              <FaTwitter
                size={40}
                className="text-white bg-gray-700 rounded-full p-2"
              />
              <FaYoutube
                size={40}
                className="text-white bg-gray-700 rounded-full p-2"
              />
            </div>
          </div>

          {/* link section */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-fit lg:-ms-40">
            {/* col1 */}
            <div>
              <h4 className="text-h4 text-white">Company</h4>
              <ul className="mt-4 text-[#F5F7FA]">
                <li className="body-regular mt-2.5">Blog</li>
                <li className="body-regular mt-2.5">About Us</li>
                <li className="body-regular mt-2.5">Contact Us</li>
                <li className="body-regular mt-2.5">Pricing</li>
                <li className="body-regular mt-2.5">Testinominals</li>
              </ul>
            </div>

            {/* col2 */}
            <div>
              <h4 className="text-h4 text-white">Support</h4>
              <ul className="mt-4 text-[#F5F7FA]">
                <li className="body-regular mt-2.5">Help center</li>
                <li className="body-regular mt-2.5">Terms of service</li>
                <li className="body-regular mt-2.5">Legal</li>
                <li className="body-regular mt-2.5">Privacy policy</li>
                <li className="body-regular mt-2.5">Status</li>
              </ul>
            </div>


            {/* col3 */}
            <div className="max-w-sm sm:w-full ">
              <h4 className="text-h4 text-white">Stay Up to date</h4>{" "}
              <div className="relative">
                <input
                  type="email"
                  name=""
                  className="inp sm:w-full mt-5 p-2 pr-10 body-regular bg-slate-50/10 placeholder:text-gray-300 shadow-lg shadow-gray-800"
                  id=""
                  placeholder="Your email address"
                />

                <div className="absolute top-[70%] z-20 -translate-y-1/2 right-3 lg:top-8 lg:translate-y-0">
                  <button className="cursor-pointer">
                    <Send size={18} className="text-white" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section></>

   
  );
};

export default Footer;
