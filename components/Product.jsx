import React from "react";
import Image from "next/image";
import Container from "./Container";
import { Jost } from "next/font/google";
import product1 from "../assets/product-1.png";
import product2 from "../assets/product-2.png";
import product3 from "../assets/product-3.png";
import product4 from "../assets/product-4.png";
import product5 from "../assets/product-5.png";
import product6 from "../assets/product-6.png";
import product7 from "../assets/product-7.png";
import product8 from "../assets/product-8.png";

const jost = Jost({ subsets: ["latin"], weight: ["400", "600", "700"] });

const Product = () => {
  return (
    <section className="my-20">
      <Container>
        <h1 className="text-center text-4xl font-semibold mb-12">
          Our Popular Products
        </h1>

        <div className="flex flex-wrap justify-center gap-[18px] mt-10">
          {/* Product 1 */}
          <div
            className="bg-white shadow-md rounded-md hover:shadow-lg transition-shadow flex flex-col items-center"
            style={{ width: "337px", height: "543px" }}
          >
            <div className="flex items-center justify-center w-full h-[429px] overflow-hidden rounded-[4px] mt-4">
              <Image
                src={product1}
                alt="Velvet Matte Lipstick"
                width={337}
                height={429}
                className="object-cover rounded-[4px]"
              />
            </div>
            <div className="p-4 flex flex-col justify-between h-[114px] w-full">
              <div>
                <h3 className="text-sm text-gray-500 font-medium mb-1">
                  Better Wood and Home
                </h3>
                <h2 className="text-lg font-semibold text-gray-800 mb-2">
                  Velvet Matte Lipstick
                </h2>
              </div>
              <p className="text-red-500 text-sm font-bold">Price: $12.99</p>
            </div>
          </div>

          {/* Product 2 */}
          <div
            className="bg-white shadow-md rounded-md hover:shadow-lg transition-shadow flex flex-col items-center"
            style={{ width: "337px", height: "543px" }}
          >
            <div className="flex items-center justify-center w-full h-[429px] overflow-hidden rounded-[4px] mt-4">
              <Image
                src={product2}
                alt="Hydrating Foundation"
                width={337}
                height={429}
                className="object-cover rounded-[4px]"
              />
            </div>
            <div className="p-4 flex flex-col justify-between h-[114px] w-full">
              <div>
                <h3 className="text-sm text-gray-500 font-medium mb-1">
                  Better Wood and Home
                </h3>
                <h2 className="text-lg font-semibold text-gray-800 mb-2">
                  Hydrating Foundation
                </h2>
              </div>
              <p className="text-red-500 text-sm font-bold">Price: $24.50</p>
            </div>
          </div>

          {/* Product 3 */}
          <div
            className="bg-white shadow-md rounded-md hover:shadow-lg transition-shadow flex flex-col items-center"
            style={{ width: "337px", height: "543px" }}
          >
            <div className="flex items-center justify-center w-full h-[429px] overflow-hidden rounded-[4px] mt-4">
              <Image
                src={product3}
                alt="Silky Smooth Compact Powder"
                width={337}
                height={429}
                className="object-cover rounded-[4px]"
              />
            </div>
            <div className="p-4 flex flex-col justify-between h-[114px] w-full">
              <div>
                <h3 className="text-sm text-gray-500 font-medium mb-1">
                  Better Wood and Home
                </h3>
                <h2 className="text-lg font-semibold text-gray-800 mb-2">
                  Silky Smooth Compact Powder
                </h2>
              </div>
              <p className="text-red-500 text-sm font-bold">Price: $18.75</p>
            </div>
          </div>

          {/* Product 4 */}
          <div
            className="bg-white shadow-md rounded-md hover:shadow-lg transition-shadow flex flex-col items-center"
            style={{ width: "337px", height: "543px" }}
          >
            <div className="flex items-center justify-center w-full h-[429px] overflow-hidden rounded-[4px] mt-4">
              <Image
                src={product4}
                alt="Nude Eyeshadow Palette"
                width={337}
                height={429}
                className="object-cover rounded-[4px]"
              />
            </div>
            <div className="p-4 flex flex-col justify-between h-[114px] w-full">
              <div>
                <h3 className="text-sm text-gray-500 font-medium mb-1">
                  Better Wood and Home
                </h3>
                <h2 className="text-lg font-semibold text-gray-800 mb-2">
                  Nude Eyeshadow Palette
                </h2>
              </div>
              <p className="text-red-500 text-sm font-bold">Price: $29.99</p>
            </div>
          </div>

          {/* Product 5 */}
          <div
            className="bg-white shadow-md rounded-md hover:shadow-lg transition-shadow flex flex-col items-center"
            style={{ width: "337px", height: "543px" }}
          >
            <div className="flex items-center justify-center w-full h-[429px] overflow-hidden rounded-[4px] mt-4">
              <Image
                src={product5}
                alt="Volumizing Mascara"
                width={337}
                height={429}
                className="object-cover rounded-[4px]"
              />
            </div>
            <div className="p-4 flex flex-col justify-between h-[114px] w-full">
              <div>
                <h3 className="text-sm text-gray-500 font-medium mb-1">
                  Better Wood and Home
                </h3>
                <h2 className="text-lg font-semibold text-gray-800 mb-2">
                  Volumizing Mascara
                </h2>
              </div>
              <p className="text-red-500 text-sm font-bold">Price: $15.40</p>
            </div>
          </div>

          {/* Product 6 */}
          <div
            className="bg-white shadow-md rounded-md hover:shadow-lg transition-shadow flex flex-col items-center"
            style={{ width: "337px", height: "543px" }}
          >
            <div className="flex items-center justify-center w-full h-[429px] overflow-hidden rounded-[4px] mt-4">
              <Image
                src={product6}
                alt="Liquid Eyeliner Pen"
                width={337}
                height={429}
                className="object-cover rounded-[4px]"
              />
            </div>
            <div className="p-4 flex flex-col justify-between h-[114px] w-full">
              <div>
                <h3 className="text-sm text-gray-500 font-medium mb-1">
                  Better Wood and Home
                </h3>
                <h2 className="text-lg font-semibold text-gray-800 mb-2">
                  Liquid Eyeliner Pen
                </h2>
              </div>
              <p className="text-red-500 text-sm font-bold">Price: $9.99</p>
            </div>
          </div>

          {/* Product 7 */}
          <div
            className="bg-white shadow-md rounded-md hover:shadow-lg transition-shadow flex flex-col items-center"
            style={{ width: "337px", height: "543px" }}
          >
            <div className="flex items-center justify-center w-full h-[429px] overflow-hidden rounded-[4px] mt-4">
              <Image
                src={product7}
                alt="Cream Blush Stick"
                width={337}
                height={429}
                className="object-cover rounded-[4px]"
              />
            </div>
            <div className="p-4 flex flex-col justify-between h-[114px] w-full">
              <div>
                <h3 className="text-sm text-gray-500 font-medium mb-1">
                  Better Wood and Home
                </h3>
                <h2 className="text-lg font-semibold text-gray-800 mb-2">
                  Cream Blush Stick
                </h2>
              </div>
              <p className="text-red-500 text-sm font-bold">Price: $14.20</p>
            </div>
          </div>

          {/* Product 8 */}
          <div
            className="bg-white shadow-md rounded-md hover:shadow-lg transition-shadow flex flex-col items-center"
            style={{ width: "337px", height: "543px" }}
          >
            <div className="flex items-center justify-center w-full h-[429px] overflow-hidden rounded-[4px] mt-4">
              <Image
                src={product8}
                alt="Highlighter Glow Powder"
                width={337}
                height={429}
                className="object-cover rounded-[4px]"
              />
            </div>
            <div className="p-4 flex flex-col justify-between h-[114px] w-full">
              <div>
                <h3 className="text-sm text-gray-500 font-medium mb-1">
                  Better Wood and Home
                </h3>
                <h2 className="text-lg font-semibold text-gray-800 mb-2">
                  Highlighter Glow Powder
                </h2>
              </div>
              <p className="text-red-500 text-sm font-bold">Price: $19.80</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Product;
