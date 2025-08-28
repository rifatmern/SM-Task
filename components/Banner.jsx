import React from "react";
import Image from "next/image";
import { FaArrowRight } from "react-icons/fa6"; 
import Container from "./Container";
import ban from "../assets/ban.png"; 

const Banner = () => {
  return (
<div className="bg-gradient-to-r from-white via-white to-pink-50 px-6 sm:px-8 md:px-12 lg:px-20 xl:px-32">
      <Container>
        <div className="grid lg:grid-cols-2 gap-8 items-center py-12">
          {/* Left Section */}
          <div className="space-y-6 text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 bg-pink-100 text-black px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium">
              <span className="w-2 h-2 rounded-full bg-[#CE4E61]"></span>
              <span>New Spring 2025 Collections</span>
            </div>

            {/* Heading */}
            <h1 className="text-2xl sm:text-3xl lg:text-5xl font-extrabold leading-snug text-gray-900">
              Fashion That <br className="hidden sm:block" />
              Feels As Good As <br className="hidden sm:block" />
              It <span className="text-[#CE4E61]">Looks</span>
            </h1>

            {/* Subheading */}
            <p className="text-gray-600 max-w-md mx-auto lg:mx-0 text-sm sm:text-base">
              Streetwear-inspired and flavor-packed, every drop celebrates
              individuality, freedom, and effortless style—where comfort meets
              cultural edge.
            </p>

            {/* Button */}
            <button className="inline-flex items-center text-white bg-[#CE4E61] hover:opacity-90 transition px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-semibold shadow-md text-sm sm:text-base">
              Get Started
              <FaArrowRight className="ml-2 w-3 h-3 sm:w-4 sm:h-4" />
            </button>
          </div>

          {/* Right Section */}
          <div className="relative flex justify-center mt-8 lg:mt-0">
            {/* Quote */}
            <div className="absolute top-3 sm:top-6 right-3 sm:right-6 w-[80px] h-[90px] sm:w-[99px] sm:h-[106px] flex flex-col gap-2 sm:gap-4 opacity-100 rotate-0 text-xs sm:text-sm text-gray-600">
              <span className="text-[#CE4E61] text-3xl sm:text-4xl leading-none">“</span>
              <p>
                I love that it’s made with gentle ingredients — no irritation at
                all, even on my sensitive skin.
              </p>
              <p className="font-medium text-gray-900">— Alia Jaren</p>
            </div>

            {/* Image */}
            <Image
              src={ban}
              alt="Model"
              width={400}
              height={500}
              className="rounded-lg object-cover w-[250px] sm:w-[350px] md:w-[400px] lg:w-[500px] h-auto"
              priority
            />
          </div>
        </div>
      </Container>
    </div>
  );
};

export default Banner;
