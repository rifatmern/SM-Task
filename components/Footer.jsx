import React from "react";
import Container from "./Container";
import Image from "next/image";
import logo from "../assets/logo.png";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
} from "react-icons/fa";
import { Jost } from "next/font/google";

const jost = Jost({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const Footer = () => {
  return (
    <footer className={`bg-black text-white ${jost.className} py-16 md:py-22`}>
      <Container>
        <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-10 md:gap-20">
          {/* Logo & Description */}
          <div className="flex flex-col space-y-4 md:w-[350px]">
            <Image src={logo} alt="logo" width={218} height={48} />
            <p className="text-sm leading-6">
              At Northbound we specialize in aligning people strategies with
              business goals. Whether you're growing, restructuring, or adapting
              to new challenges, we help ensure your organization has the right
              talent, in the right place, at the right time.
            </p>
            {/* Social Icons */}
          </div>

          {/* Address */}
          <div className="flex flex-col space-y-2 md:w-[250px]">
            <h3 className="text-lg font-semibold">Services</h3>
            <p className="text-sm">Our model</p>
            <p className="text-sm">Talent and Workforce Strategy</p>
            <p className="text-sm">Optimize your Talent processes</p>
            <p className="text-sm">Interim Consultants</p>
            <p className="text-sm">Advisory Services</p>
            <p className="text-sm">Recruitment and Executive Search</p>
          </div>

          {/* Useful Links */}
          <div className="flex flex-col space-y-2 md:w-[250px]">
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <ul className="flex flex-col gap-1 text-sm">
              <li>
                <a href="#">Consulting Services</a>
              </li>
              <li>
                <a href="#">About us</a>
              </li>
              <li>
                <a href="#">Knowledge bank</a>
              </li>
              <li>
                <a href="#">Terms & Conditions</a>
              </li>
            </ul>
            <div className="flex space-x-4 mt-2">
              <FaLinkedinIn className="hover:text-green-500 cursor-pointer" />
            </div>
          </div>
        </div>
        <div className=" text-sm py-4 border-t border-white/20 mt-10">
          &copy; {new Date().getFullYear()} Copyright Bendertm I All Right Reserved
        </div>
      </Container>

    </footer>
  );
};

export default Footer;
