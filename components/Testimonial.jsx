import React from "react";
import Container from "./Container";
import Image from "next/image";
import Sinigdha from "../assets/testi1.png";
import Sinigdha2 from "../assets/testi2.png";
import Sinigdha3 from "../assets/testi3.png";

const Testimonial = () => {
  return (
    <section className="bg-neutral-200 py-8 md:py-14 w-full my-20">
      <Container>
        {/* Section title */}
        <h2 className="text-4xl font-semibold text-center mb-14">
          Customer Testimonial
        </h2>

        <div
          className="
            flex flex-col lg:flex-row 
            items-center lg:items-start justify-between relative 
            gap-6 lg:gap-0 
            px-6 sm:px-10 md:px-14 lg:px-0 
            text-center lg:text-left
          "
        >
          {/* Left side cards */}
          <div className="flex flex-col md:flex-row gap-6 md:gap-8 w-full lg:w-3/5 relative z-10">
            {/* Card 1 */}
            <div className="bg-white p-5 md:py-7 rounded-sm shadow-md w-full">
              <div className="flex items-center gap-3 mb-4 justify-center lg:justify-start">
                <Image
                  src={Sinigdha}
                  alt="user"
                  width={40}
                  height={40}
                  className="rounded-full"
                />
                <div className="text-left">
                  <h3 className="font-semibold">Afiya Jaman Sinigdha</h3>
                  <h4 className="text-xs text-gray-500">Designer</h4>
                </div>
              </div>
              <p className="text-sm text-gray-700">
                Explore our collection of carefully chosen products, expert
                advice, and inspiring stories designed to help you discover your
                full potential. Whether you are seeking inspiration, advice, or
                the perfect product to elevate your routine.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white p-5 md:py-7 rounded-sm shadow-md w-full relative lg:-mr-16">
              <div className="flex items-center gap-3 mb-4 justify-center lg:justify-start">
                <Image
                  src={Sinigdha2}
                  alt="user"
                  width={40}
                  height={40}
                  className="rounded-full"
                />
                <div className="text-left">
                  <h3 className="font-semibold">Afiya Jaman Sinigdha</h3>
                  <h4 className="text-xs text-gray-500">Designer</h4>
                </div>
              </div>
              <p className="text-sm text-gray-700">
                Explore our collection of carefully chosen products, expert
                advice, and inspiring stories designed to help you discover your
                full potential. Whether you are seeking inspiration, advice, or
                the perfect product to elevate your routine.
              </p>
            </div>
          </div>

          {/* Right-side image */}
          <div className="relative flex-shrink-0 w-full lg:w-auto mt-6 lg:mt-0">
            <Image
              src={Sinigdha3}
              alt="testimonial illustration"
              width={500}
              height={400}
              className="rounded-sm shadow-lg w-full lg:w-auto"
            />
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Testimonial;
