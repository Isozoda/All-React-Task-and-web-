import React from "react";
import { Link, Outlet } from "react-router-dom";
import logo from "../assets/image.png";
import Icons from "../assets/socials.png";
import footerImage from "../assets/awards.png";
import heart from "../assets/Heart.png";
const Layout = () => {
  return (
    <>
      <header className="bg-gray-900 py-3 sticky top-0 w-full flex items-center justify-around text-white">
        <img src={logo} alt="" />
        <Link to="/">
          <p className="font-bold text-xl">Home</p>
        </Link>
        <Link to="/about">
          <p className="font-bold text-xl">About</p>
        </Link>
        <Link to="/blog">
          <p className="font-bold text-xl">Blog</p>
        </Link>
        <Link to="/service">
          <p className="font-bold text-xl">Services</p>
        </Link>

        <Link to="/case-studies">
          <p className="font-bold text-xl">Case Studies</p>
        </Link>
        <Link to="/contact">
          <p className="font-bold text-xl">Contact</p>
        </Link>
        <button className="bg-[#7772F1] text-white rounded-2xl py-3 px-8">
          Talk to a human
        </button>
      </header>
      <main>
        <Outlet />
      </main>
      <footer className="bg-[#1E212C] mt-10 text-white pt-20 pb-5">
        <div className="flex justify-between mb-10 border-b pb-15 w-[90%] m-auto">
          <div className="">
            <img className="mb-6" src={logo} alt="" />
            <p className="mb-10">
              Createx SEO Agency is a full-service digital marketing <br />{" "}
              agency. We help businesses make more money <br /> through a wealth
              of performance data and market <br />
              research. We create science-based SEO strategies <br />
              to empower our clients.
            </p>
            <img src={Icons} alt="" />
          </div>
          <div className="">
            <h1 className="text-xl font-bold mb-3">COMPANY</h1>
            <p className="font-bold mb-3">About Us</p>
            <p className="font-bold mb-3">Case Studies</p>
            <p className="font-bold mb-3">Blog</p>
            <p className="font-bold mb-3">Careers</p>
            <p className="font-bold mb-3">Contacts</p>
          </div>
          <div className="">
            <h1 className="text-xl font-bold mb-3">SERVICES</h1>
            <p className="font-bold mb-3">Social Media</p>
            <p className="font-bold mb-3">SEO</p>
            <p className="font-bold mb-3">Research</p>
            <p className="font-bold mb-3">Content & PR</p>
            <p className="font-bold mb-3">Payed Traffic</p>
          </div>
          <div className="">
            <h1 className="text-xl font-bold mb-3">CONTACT US</h1>
            <p className="font-bold mb-3">(405) 555-0128</p>
            <p className="font-bold mb-3">hello@createx.com</p>
          </div>
          <div className="">
            <h1 className="text-xl font-bold mb-3">
              SIGN UP TO OUR NEWSLETTER
            </h1>
            <input
              type="text"
              className="bg-[#FFFFFF1F] px-10 py-2 rounded-xl mb-3 border border-[#FFFFFF33]"
            />
            <p className="font-bold text-xs mb-3">
              *Subscribe to our newsletter to and early
              <br /> updates from Createx SEO Agency.
            </p>
          </div>
        </div>
        <div className="flex w-[90%] mb-8 m-auto justify-between">
          <img src={footerImage} alt="" />
          <p className="text-white">GO TO TOP</p>
        </div>
      </footer>
    </>
  );
};

export default Layout;
