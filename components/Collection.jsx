import React from 'react';
import Container from './Container';
import Image from 'next/image';
import col from "../assets/col.png";
import col1 from "../assets/col1.png";
import col2 from "../assets/col2.png";
import col3 from "../assets/col3.png";

function Collection() {
  return (
    <Container>
      <section className="py-12 bg-white">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-8">Browse by Collection</h2>

          {/* Responsive Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 justify-items-center">
            
            {/* Card 1 */}
            <div className="flex flex-col items-center">
              <div
                className="relative"
                style={{
                  width: '150px',
                  height: '200px',
                  borderRadius: '50% / 60%',
                  overflow: 'hidden',
                }}
              >
                <Image src={col} alt="Oil Cleansers" fill className="object-cover" />
              </div>
              <h3 className="text-base font-semibold mt-4">Oil Cleansers</h3>
              <p className="text-sm text-red-500 mt-1">5 Items</p>
            </div>

            {/* Card 2 */}
            <div className="flex flex-col items-center">
              <div
                className="relative"
                style={{
                  width: '150px',
                  height: '200px',
                  borderRadius: '50% / 60%',
                  overflow: 'hidden',
                }}
              >
                <Image src={col1} alt="Hand Cream" fill className="object-cover" />
              </div>
              <h3 className="text-base font-semibold mt-4">Hand Cream</h3>
              <p className="text-sm text-red-500 mt-1">5 Items</p>
            </div>

            {/* Card 3 */}
            <div className="flex flex-col items-center">
              <div
                className="relative"
                style={{
                  width: '150px',
                  height: '200px',
                  borderRadius: '50% / 60%',
                  overflow: 'hidden',
                }}
              >
                <Image src={col2} alt="Toners Skin" fill className="object-cover" />
              </div>
              <h3 className="text-base font-semibold mt-4">Toners Skin</h3>
              <p className="text-sm text-red-500 mt-1">5 Items</p>
            </div>

            {/* Card 4 */}
            <div className="flex flex-col items-center">
              <div
                className="relative"
                style={{
                  width: '150px',
                  height: '200px',
                  borderRadius: '50% / 60%',
                  overflow: 'hidden',
                }}
              >
                <Image src={col3} alt="Face Mask" fill className="object-cover" />
              </div>
              <h3 className="text-base font-semibold mt-4">Face Mask</h3>
              <p className="text-sm text-red-500 mt-1">5 Items</p>
            </div>
          </div>
        </div>
      </section>
    </Container>
  );
}

export default Collection;
