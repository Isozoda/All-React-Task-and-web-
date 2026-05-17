import React from "react";
import { Link, Outlet } from "react-router";
import "../App.css";

import logo from "../assets/image.png";
import logoFooter from "../assets/image copy 3.png";
import image1 from "../assets/image copy.png";
import image2 from "../assets/image copy 2.png";

import imageofIcon from "../assets/socials (1).png";
import upImage from "../assets/up.png";

const Layout = () => {
  return (
    <div>
      <header className="py-5 w-full z-50 shadow sticky top-0 bg-white">
        <div className="flex items-center justify-between w-[90%] m-auto">
          <img src={logo} alt="" />
          <div className="flex items-center gap-10">
            <Link to="/">
              <p className="text-[#424551] hover:text-[#FF5A30] font-black text-xl">Home</p>
            </Link>
            <Link to="/about">
              <p className="text-[#424551] hover:text-[#FF5A30] font-black text-xl">About As</p>
            </Link>
            <Link to="/service">
              <p className="text-[#424551] hover:text-[#FF5A30] font-black text-xl">Services</p>
            </Link>
            <Link to="/work">
              <p className="text-[#424551] hover:text-[#FF5A30] font-black text-xl">Work</p>
            </Link>
            <Link to="/contact">
              <p className="text-[#424551] hover:text-[#FF5A30] font-black text-xl">Contacts</p>
            </Link>
          </div>
          <div className="flex items-center gap-12">
            <div className="flex items-center gap-2">
              <img src={image1} alt="" />
              <div className="">
                <p className="text-[#424551] font-bold mb-1">Call us</p>
                <p className="text-[#1E212C] font-bold">(405) 555-0128</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <img src={image2} alt="" />
              <div className="">
                <p className="text-[#424551] font-bold mb-1">Talk to us</p>
                <p className="text-[#1E212C] font-bold">hello@createx.com</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <footer>
        <div id="bg1" className="pt-10 pl-220 mb-10">
          <div className="py-12 w-[495px] rounded-xl bg-white text-[#1E212C] font-bold px-10">
            <h1 className="text-2xl mb-6 text-center">
              A quick way to discuss details
            </h1>
            <div className="mb-6">
              <p className="text-[#424551] mb-3 ">Name*</p>
              <input
                className="bg-[#F4F5F6] py-3 px-4 w-full border border-[#D7DADD] rounded-xl outline-none"
                type="text"
                placeholder="Your name"
              />
            </div>
            <div className="mb-6">
              <p className="text-[#424551] mb-3 ">Phone*</p>
              <input
                className="bg-[#F4F5F6] py-3 px-4 w-full border border-[#D7DADD] rounded-xl outline-none"
                type="number"
                placeholder="Your phone number"
              />
            </div>
            <div className="mb-6">
              <p className="text-[#424551] mb-3 ">Email*</p>
              <input
                className="bg-[#F4F5F6] py-3 px-4 w-full border border-[#D7DADD] rounded-xl outline-none"
                type="text"
                placeholder="Your working email"
              />
            </div>
            <div className="mb-6">
              <p className="text-[#424551] mb-3 ">Message*</p>
              <textarea
                className="bg-[#F4F5F6] px-5 py-3 h-22 rounded-xl min-h-22 max-h-22 w-full outline-none"
                placeholder="Your message"
              ></textarea>
            </div>
            <div className="flex items-start gap-4 mb-7">
              <input className="mt-2" type="checkbox" />
              <p className="text-[#424551] font-bold ">
                I agree to receive communications from Createx <br />
                Construction Bureau.
              </p>
            </div>
            <button className="bg-[#FF5A30] ml-25 text-white text-xl py-3 px-9 rounded-xl">
              send request
            </button>
          </div>
        </div>
        <div className="bg-[#1E212C] py-20 text-white">
          <div className="w-[90%] m-auto">
            <div className="flex mb-18 justify-between">
              <div className="">
                <div className="flex mb-6 gap-15">
                  <img src={logoFooter} alt="" />
                  <img src={imageofIcon} alt="" />
                </div>
                <p className="font-bold">
                  Createx Construction Bureau has been successfully operating
                  in the USA <br /> construction market since 2000. We are proud
                  to offer you quality <br /> construction and exemplary
                  service. Our mission is to set the highest <br /> standards
                  for construction sphere.
                </p>
              </div>
              <div className="">
                <h1 className="text-2xl font-bold mb-6">Let’s stay in touch</h1>
                <div className="flex justify-between bg-[#FFFFFF33] rounded-xl items-center w-[495px] mb-5">
                  <input
                    className="py-3 px-4 outline-none"
                    placeholder="Your email address"
                    type="email"
                  />
                  <button className="text-white bg-[#FF5A30] text-xl font-bold py-3 px-6 rounded-xl">
                    subscribe
                  </button>
                </div>
                <p className="font-bold text-xs">
                  *Subscribe to our newsletter to receive communications and
                  early updates from Createx <br /> Construction Bureau.
                </p>
              </div>
            </div>
            <div className="flex justify-between mb-10 w-[70%]">
              <div className="">
                <h1 className="font-bold mb-3 ">HEAD OFFICE</h1>
                <p className="font-bold mb-2 text-[14px]">
                  Address: 8502 Preston Rd. Inglewood, New York
                </p>
                <p className="font-bold mb-2 text-[14px]">
                  Call: (405) 555-0128
                </p>
                <p className="font-bold mb-2 text-[14px]">
                  Email: hello@createx.com
                </p>
              </div>
              <div className="">
                <h1 className="font-bold mb-3 ">WHO WE ARE</h1>
                <p className="font-bold mb-2 text-[14px]">About Us</p>
                <p className="font-bold mb-2 text-[14px]">
                  Available Positions
                </p>
                <p className="font-bold mb-2 text-[14px]">Contacts</p>
              </div>
              <div className="">
                <h1 className="font-bold mb-3 ">OUR EXPERIENCE</h1>
                <p className="font-bold mb-2 text-[14px]">Services</p>
                <p className="font-bold mb-2 text-[14px]">Work</p>
                <p className="font-bold mb-2 text-[14px]">News</p>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <p className="font-semibold">
                © All rights reserved. Made with by Createx Studio
              </p>
              <img src={upImage} alt="" />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
