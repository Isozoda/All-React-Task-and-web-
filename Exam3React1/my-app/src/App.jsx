import React, { useEffect, useState } from "react";
import axios from "axios";

import "./App.css";

import { Button } from "antd";

import logo from "./assets/logo (16).png";
import Mockapi from "./components/mockapi";

import BookImages from "./assets/img.png";
import paginationImage from "./assets/arrows.png";
import Card from "./components/card";
import image8 from "./assets/img (1).png";
import image10 from "./assets/img (2).png";
import Swager from "./components/swager";

import imagessss from "./assets/holder.png";
import imageFooter from "./assets/img (3).png";
import imageFooter2 from "./assets/img (4).png";
import imageFooter3 from "./assets/img (5).png";
import imageFooter4 from "./assets/img (6).png";
import imageFooter5 from "./assets/img (7).png";
import imageFooter6 from "./assets/img (8).png";

import airplane from "./assets/icon (12).png";
import airplane2 from "./assets/icon (13).png";

const App = () => {
  return (
    <>
      <header id="Bagaga" className="mb-45">
        <div className="flex py-10 items-center justify-between w-[90%] m-auto">
          <img src={logo} alt="" />
          <p className="font-bold">Bagaga</p>
          <p className="font-bold">Offers</p>
          <p className="font-bold">E-book</p>
          <p className="font-bold">Deetinations</p>
          <p className="font-bold">blog</p>
          <p className="font-bold">testemonial</p>
          <p className="font-bold">contact us</p>
        </div>
        <h1 className="text-8xl font-bold pl-60 pt-40">
          Explore, Dream, Travel{" "}
        </h1>
      </header>

      <div className="bg-[#00000060] w-[980px] left-65 absolute top-160 rounded-4xl p-9">
        <div className="flex items-center justify-center gap-40">
          <div className="bg-white w-[400px] p-8 flex items-center justify-between rounded-4xl ">
            <div className="">
              <h1 className="text-[#00000080] font-bold mb-3 ">Living From</h1>
              <h1 className="text-[#292D32] font-bold text-2xl ">Dubai</h1>
            </div>
            <img src={airplane} alt="" />
            <div className="">
              <h1 className="text-[#00000080] font-bold mb-3 ">Going to</h1>
              <h1 className="text-[#292D32] font-bold text-2xl ">Istanbul</h1>
            </div>
          </div>
          <div className="bg-white w-[450px] p-8 flex items-center justify-between rounded-4xl ">
            <div className="">
              <h1 className="text-[#00000080] font-bold mb-3 ">Leave</h1>
              <h1 className="text-[#292D32] font-bold text-2xl ">
                23 Jan, Sat
              </h1>
            </div>
            <img src={airplane2} alt="" />
            <div className="">
              <h1 className="text-[#00000080] font-bold mb-3 ">Return</h1>
              <h1 className="text-[#292D32] font-bold text-2xl ">
                14 Jan, Thu
              </h1>
            </div>
          </div>
        </div>
      </div>

      <Mockapi />

      <section className=" bg-[#F4F2EE] mb-20">
        <div className="flex w-[90%]  m-auto  items-center justify-between">
          <img src={BookImages} alt="" />
          <div className="">
            <h1 className="text-[#177BA5] font-bold text-5xl mb-8">
              Discover the world with us
            </h1>
            <p className="text-[#292D32] text-xl mb-8">
              Would you explore nature paradise in the world, let’s <br />
              find the best destination in world with us, Would you <br />
              explore nature paradise in the world, let’s find the <br />
              best destination in world with us.
            </p>
            <Button type="primary">Download Guide Book</Button>
          </div>
        </div>
      </section>

      <section className="w-[90%] m-auto mb-35">
        <div className="flex items-center justify-between">
          <div className="">
            <h1 className="text-[#292D32] font-bold text-5xl mb-8">
              Destinations You <br />
              Shouldn't Miss
            </h1>
            <p className="text-[#292D32] font-bold text-xl mb-8">
              Choose Your Destination and <br /> Contact Our Experts for the
              Best <br /> Deals!
            </p>
            <img className="" src={paginationImage} alt="" />
          </div>
          <div className="grid grid-cols-3 gap-8">
            <div id="bg2" className="rounded-[50px]">
              <h1 className="text-2xl font-bold text-center mt-70">
                Indonesia
              </h1>
            </div>
            <div id="bg3" className="rounded-[50px]">
              <h1 className="text-2xl font-bold text-center mt-70">
                Santorini
              </h1>
            </div>
            <div id="bg4" className="rounded-[50px]">
              <h1 className="text-2xl font-bold text-center mt-70">Amazon</h1>
            </div>
          </div>
        </div>
      </section>

      <section className="w-[80%] m-auto mb-30">
        <h1 className="text-5xl text-center font-bold mb-18 text-[#292D32] ">
          Read Before You Travel
        </h1>
        <Card
          style={{ flexDirection: "row" }}
          name="NUSA PENIDA ISLAND GUIDE"
          p="The beautiful, exotic Nusa Penida island lies just 25 kilometers from Bali, the most famous tourist destination in Indonesia."
          img={image8}
        />
        <Card
          style={{ flexDirection: "row-reverse" }}
          name="17 BEST WATERFALLS IN INDONESIA"
          p="Putting together an Indonesia waterfall guide is tough, because there are so many great waterfalls in this country."
          img={image10}
        />
      </section>

      <Swager />

      <section
        id="bg-10"
        className="mb-10 flex flex-col items-center justify-center text-center"
      >
        <h1 className="text-[#292D32] text-4xl  font-bold mb-8">
          Register now for this weekend and <br />
          save up to 10%!
        </h1>
        <Button type="primary">Book Now</Button>
      </section>

      <footer>
        <div className="flex py-10 justify-between w-[90%] m-auto ">
          <div className="">
            <h1 className="text-[#292D32] font-bold text-xl mb-3">
              Stay Connected
            </h1>
            <p className="text-[#292D32] font-bold mb-3 ">
              Address: Istanbul, Turkey
            </p>
            <p className="text-[#292D32] font-bold mb-3 ">
              Phone: (+90) 985 98 75
            </p>
            <h3 className="text-[#292D32] font-bold text-[19px] mb-4">
              Follow us on social media
            </h3>
            <img src={imagessss} alt="" />
          </div>
          <div className="">
            <h1 className="text-[#292D32] font-bold text-2xl mb-4">Travello</h1>
            <p className="text-[#292D32] font-bold mb-3">About Us</p>
            <p className="text-[#292D32] font-bold mb-3">Careers</p>
            <p className="text-[#292D32] font-bold mb-3">Collaboration</p>
            <p className="text-[#292D32] font-bold mb-3">Destinations</p>
            <p className="text-[#292D32] font-bold mb-3">policies</p>
          </div>
          <div className="">
            <h1 className="text-[#292D32] font-bold text-2xl mb-4">
              On Instagram
            </h1>
            <div className="grid grid-cols-3 gap-3">
              <img src={imageFooter} alt="" />
              <img src={imageFooter2} alt="" />
              <img src={imageFooter3} alt="" />
              <img src={imageFooter4} alt="" />
              <img src={imageFooter5} alt="" />
              <img src={imageFooter6} alt="" />
            </div>
          </div>
          <div className="">
            <h1 className="text-[#292D32] font-bold text-2xl mb-4">
              Newsletter
            </h1>
            <p className="text-[#292D32] font-bold mb-3">
              get updated news and offers!
            </p>
            <button className="text-[#292D3280] border-2 rounded-4xl border-[#00000040] font-bold py-4 px-10 mb-3">
              Enter Your Email Address
            </button>{" "}
            <br />
            <button className="text-white bg-[#177BA5] border-none rounded-4xl font-bold py-4 px-10 mb-3">
              Get the Hottest offers
            </button>
          </div>
        </div>
        <p className="bg-[#292D32] text-white py-4 w-full text-center">
          All Rights Reserved for Pigment Store.
        </p>
      </footer>
    </>
  );
};

export default App;
