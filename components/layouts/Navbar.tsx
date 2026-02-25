"use client";

import Image from "next/image";
import React, { useState } from "react";
import logo from "public/Logo1.png";
import { Button } from "../ui/button";
import { Menu, X } from "lucide-react";

const Navbar: React.FC = () => {
  const [open, setOpen] = useState<boolean>(false);

  const navItems: string[] = [
    "Home",
    "Service",
    "Feature",
    "Product",
    "Testimonial",
    "FAQ",
  ];

  return (
    <header className="bg-[#F5F7FA]/80 backdrop-blur sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Image src={logo} alt="logo" className="h-8 w-auto text-[#263238]" />

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-10">
            <span className="text-nav cursor-pointer text-[#18191F]">Home</span>
            <span className="text-nav2 cursor-pointer text-[#18191F]">
              Service
            </span>

            <span className="text-nav2 cursor-pointer text-[#18191F]">
              Feature
            </span>

            <span className="text-nav2 cursor-pointer text-[#18191F]">
              Product
            </span>

            <span className="text-nav2 cursor-pointer text-[#18191F]">
              Testimonial
            </span>
            <span className="text-nav2 cursor-pointer text-[#18191F]">FAQ</span>
          </nav>

          {/* Desktop Buttons */}
          <div className="hidden lg:flex items-center gap-4">
            <Button variant="ghost" className="text-primary">
              Login
            </Button>
            <button className="nav-btn bg-primary label-medium text-white">
              Sign up
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="lg:hidden border-t bg-white">
          <div className="px-6 py-6 space-y-5">
            {navItems.map((item: string) => (
              <div
                key={item}
                className="text-base font-medium cursor-pointer hover:text-primary transition"
              >
                {item}
              </div>
            ))}

            <div className="pt-4 flex flex-col gap-3">
              <Button variant="ghost" className="w-full text-primary">
                Login
              </Button>
              <Button className="w-full">Sign Up</Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;