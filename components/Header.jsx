import React from "react";
import Container from "./Container";
import { Arsenal } from "next/font/google";

// Load Arsenal font
const arsenal = Arsenal({
  subsets: ["latin"],
  weight: ["400", "700"], // regular and bold weights
});

function Header() {
  return (
    <header>
      <section className={`${arsenal.className} bg-black text-white`}>
        <Container>
          <div className="text-center py-3.5 px-4 font-bold text-[16px] leading-[100%] tracking-[0%]">
            30% OFF ALL ITEMS & FREE SHIPPING WITH CODE
            <span className="font-semibold"> "SPRING30"</span> + 10% STORE
            CREDIT ON FIRST ORDER
          </div>
        </Container>
      </section>
    </header>
  );
}

export default Header;
