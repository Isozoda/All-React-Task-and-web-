import React from "react";
import "../App.css";
import image1 from "../assets/pager.png";
import image2 from "../assets/video.png";
import image3 from "../assets/image copy 4.png";
import image4 from "../assets/image copy 5.png";
import image5 from "../assets/image copy 6.png";
import image7 from "../assets/image copy 7.png";
import image8 from "../assets/image copy 8.png";
import image10 from "../assets/image copy 10.png";
import image11 from "../assets/image copy 11.png";

const Home = () => {
  return (
    <>
      <div id="bg2" className="text-white mb-20">
        <h1 className="text-6xl pt-40 w-[90%] m-auto font-extrabold mb-6">
          CREATEX <br /> CONSTRUCTION
        </h1>
        <p className="font-semibold w-[90%] m-auto mb-15">
          Cras ultrices leo vitae non viverra. Fringilla nisi quisque <br />{" "}
          consequat, dignissim vitae proin ipsum sed. Pellentesque nec <br />{" "}
          turpis purus eget pellentesque integer ipsum elementum felis.
        </p>
        <div className="flex w-[90%] m-auto items-center mb-20 gap-6">
          <button className="border font-bold border-white bg-transparent text-white py-3 px-10 rounded-xl">
            Learn more about us
          </button>
          <button className="border-none font-bold bg-[#FF5A30] text-white py-3 px-10 rounded-xl">
            SUBMIT REQUEST
          </button>
        </div>
        <img className="ml-20" src={image1} alt="" />
      </div>
      <div className="w-[90%] m-auto mb-25">
        <h1 className="text-[#1E212C] font-bold text-5xl mb-6 text-center">
          We are Createx Construction Bureau{" "}
        </h1>
        <p className="text-[14px] text-[#787A80] text-center text-xl font-bold mb-15">
          We are rightfully considered to be the best construction company in
          the USA.
        </p>
        <img className="w-full" src={image2} alt="" />
      </div>
      <div className="w-[90%] m-auto mb-30">
        <h1 className="text-[#1E212C] font-bold text-5xl mb-6 text-center">
          Our core values
        </h1>
        <p className="text-[14px] text-[#787A80] text-center text-xl font-bold mb-15">
          Our mission is to set the highest standards for construction sphere.
        </p>
        <div className="grid grid-cols-3 gap-20 ">
          <div className="text-center p-6 shadow rounded-xl">
            <img className="ml-40 mb-3" src={image3} alt="" />
            <h1 className="text-[#1E212C] font-bold mb-2.5">Quality</h1>
            <p className="text-[#787A80] font-semibold text-[14px] ">
              Culpa nostrud commodo ea consequat <br /> aliquip reprehenderit.
              Veniam velit <br /> nostrud aliquip sunt.
            </p>
          </div>
          <div className="text-center p-6 shadow rounded-xl">
            <img className="ml-40 mb-3" src={image4} alt="" />
            <h1 className="text-[#1E212C] font-bold mb-2.5">Safety</h1>
            <p className="text-[#787A80] font-semibold text-[14px] ">
              Anim reprehenderit sint voluptate <br /> exercitation adipisicing
              laborum <br />
              adipisicing. Minim empor est ea.
            </p>
          </div>
          <div className="text-center p-6 shadow rounded-xl">
            <img className="ml-40 mb-3" src={image5} alt="" />
            <h1 className="text-[#1E212C] font-bold mb-2.5">Comfort</h1>
            <p className="text-[#787A80] font-semibold text-[14px] ">
              Sit veniam aute dolore adipisicing nulla <br /> sit culpa. Minim
              mollit voluptate <br /> ullamco proident ea ad.
            </p>
          </div>
        </div>
      </div>
      <div className="w-[90%] m-auto mb-10">
        <h1 className="text-[#1E212C] font-bold text-5xl mb-6 text-center">
          Want to know more? Ask us a question:
        </h1>
        <div className="flex mt-20 mb-18 items-end justify-between ">
          <div className="">
            <h1 className="text-[#424551] font-bold mb-2">Name</h1>
            <input
              className="py-3 px-4 outline-none bg-[#F4F5F6] border border-[#D7DADD] rounded-xl w-90"
              type="text"
              placeholder="Your name"
            />
          </div>
          <div className="">
            <h1 className="text-[#424551] font-bold mb-2">Phone</h1>
            <input
              className="py-3 px-4 outline-none bg-[#F4F5F6] border border-[#D7DADD] rounded-xl w-90"
              type="text"
              placeholder="Your phone"
            />
          </div>
          <div className="">
            <h1 className="text-[#424551] font-bold mb-2">Message</h1>
            <input
              className="py-3 px-4 outline-none bg-[#F4F5F6] border border-[#D7DADD] rounded-xl w-90"
              type="text"
              placeholder="Your message"
            />
          </div>
          <button className="text-white w-30 bg-[#FF5A30] font-bold py-3 px-6 rounded-xl">
            Send
          </button>
        </div>
      </div>
      <section className="bg-gray-100">
        <div className="w-[90%] py-20 m-auto mb-20">
          <h1 className="text-[#1E212C] font-bold text-5xl mb-6 text-center">
            Our services
          </h1>
          <p className="text-[14px] text-[#787A80] text-center text-xl font-bold mb-15">
            Createx Construction Bureau is a construction giant with a full
            range of construction services.
          </p>
          <div className="grid grid-cols-4 mb-20 gap-8">
            <div className="p-20 bg-white rounded-xl shadow text-center">
              <img className="mb-6 ml-15 w-13 h-13" src={image7} alt="" />
              <h1 className="text-[#1E212C] font-extrabold text-xl">
                Construction
              </h1>
            </div>
            <div className="p-20 bg-white rounded-xl shadow text-center">
              <img className="mb-6 ml-15 w-13 h-13" src={image8} alt="" />
              <h1 className="text-[#1E212C] font-extrabold text-xl">
                Project Development
              </h1>
            </div>
            <div
              id="bg3"
              className="p-20 bg-white rounded-xl shadow text-center"
            >
              <img className="mb-6 ml-15 w-13 h-13" src={image10} alt="" />
              <h1 className="text-white font-extrabold text-xl">
                Interior Design
              </h1>
            </div>
            <div className="p-20 bg-white rounded-xl shadow text-center">
              <img className="mb-6 ml-15 w-13 h-13" src={image11} alt="" />
              <h1 className="text-[#1E212C] font-extrabold text-xl">Repairs</h1>
            </div>
          </div>
          <div className="flex items-center justify-center gap-40">
            <h1 className="text-[#1E212C] font-extrabold text-2xl">Learn more about our services</h1>
            <button className="text-white py-3 px-5 bg-[#FF5A30] rounded-xl">View services</button>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
