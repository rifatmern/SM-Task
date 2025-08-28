import React from 'react';
import Image from 'next/image';
import Container from './Container';
import perfume from '../assets/anc.png';
import perfume1 from '../assets/anc1.png';

const Radiance = () => {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row gap-4">
        {/* Left Card */}
        <div className="relative w-full md:w-1/3 h-[400px] rounded-lg overflow-hidden shadow-lg">
          <Image
            src={perfume}
            alt="Perfume Bottle 1"
            layout="fill"
            objectFit="cover"
          />
          <button className="absolute left-3 top-1/2 transform -translate-y-1/2 w-10 h-10 rounded-full bg-white text-black shadow hover:scale-105 transition">
            ←
          </button>
        </div>

        {/* Middle Card */}
        <div className="relative w-full md:w-1/3 h-[400px] rounded-lg overflow-hidden shadow-lg">
          <Image
            src={perfume1}
            alt="Perfume Bottle 2"
            layout="fill"
            objectFit="cover"
          />
          <button className="absolute right-3 top-1/2 transform -translate-y-1/2 w-10 h-10 rounded-full bg-white text-black shadow hover:scale-105 transition">
            →
          </button>
        </div>

        {/* Right Card - Text Block */}
        <div className="w-full md:w-1/3 bg-neutral-800 text-white rounded-lg p-8 flex flex-col justify-center">
          <p className="text-sm text-orange-400 mb-2">Ready to Shop</p>
          <h2 className="text-2xl font-bold mb-4 leading-snug">
            Revolutionizing Your Skins <br />
            Journey to Radiance
          </h2>
          <button className="w-fit px-5 py-2 bg-white text-black rounded hover:bg-gray-200 transition">
            SHOP NOW →
          </button>
        </div>
      </div>
    </section>
  );
};

export default Radiance;
