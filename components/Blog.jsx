import React from "react";
import Image from "next/image";
import { Inter, Roboto } from "next/font/google";
import Container from "./Container"; 
import blog from "../assets/blog.png"; 
import blog1 from "../assets/blog1.png";
import blog2 from "../assets/blog2.png";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const Blog = () => {
  return (
    <section className={`${inter.className} ${roboto.className} mb-20 lg:mb-40`}>
      <Container>
        {/* Section Title */}
        <h1 className="text-3xl md:text-4xl font-semibold text-center mt-10 md:mt-20 mb-6 md:mb-10">
          Latest News and Blog
        </h1>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 items-start 
                        px-6 sm:px-10 md:px-14 lg:px-0 text-center md:text-left">
          
          {/* First Text Card */}
          <div>
            <h2 className="font-semibold text-xl md:text-2xl">
              Embrace the Art of Color Harmony
            </h2>
            <p className="text-[#686565] mt-3 text-sm md:text-base">
              Explore our collection of carefully chosen products, expert advice,
              and inspiring stories designed to help you discover your full
              potential. Whether you are seeking inspiration, advice, or the
              perfect product to elevate your routine.
            </p>
            <button className="bg-[#CE4E61] text-white font-semibold px-8 md:px-16 py-2 md:py-3 rounded mt-5 hover:bg-pink-700 transition">
              Read more
            </button>
          </div>

          {/* First Image */}
          <div className="relative w-full h-64 md:h-80">
            <Image
              src={blog}
              alt="Model"
              fill
              className="object-cover rounded"
            />
          </div>

          {/* Second Text Card */}
          <div>
            <h2 className="font-semibold text-xl md:text-2xl">
              Embrace the Art of Color Harmony
            </h2>
            <p className="text-[#686565] mt-3 text-sm md:text-base">
              Explore our collection of carefully chosen products, expert advice,
              and inspiring stories designed to help you discover your full
              potential. Whether you are seeking inspiration, advice, or the
              perfect product to elevate your routine.
            </p>
            <button className="border border-[#CE4E61] text-black font-semibold px-8 md:px-16 py-2 md:py-3 rounded mt-5 hover:bg-[#CE4E61] hover:text-white transition">
              Read more
            </button>
          </div>

          {/* Second Row - Image */}
          <div className="relative w-full h-64 md:h-80">
            <Image
              src={blog1}
              alt="Model 2"
              fill
              className="object-cover rounded"
            />
          </div>

          {/* Second Row - Text */}
          <div>
            <h2 className="font-semibold text-xl md:text-2xl">
              Embrace the Art of Color Harmony
            </h2>
            <p className="text-[#686565] mt-3 text-sm md:text-base">
              Explore our collection of carefully chosen products, expert advice,
              and inspiring stories designed to help you discover your full
              potential. Whether you are seeking inspiration, advice, or the
              perfect product to elevate your routine.
            </p>
            <button className="border border-[#CE4E61] text-black font-semibold px-8 md:px-16 py-2 md:py-3 rounded mt-5 hover:bg-[#CE4E61] hover:text-white transition">
              Read more
            </button>
          </div>

          {/* Second Row - Image */}
          <div className="relative w-full h-64 md:h-80">
            <Image
              src={blog2}
              alt="Model 3"
              fill
              className="object-cover rounded"
            />
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Blog;
