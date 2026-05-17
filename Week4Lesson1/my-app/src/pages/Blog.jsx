import React from "react";
import image10 from "../assets/image copy 3.png";
import image11 from "../assets/image copy 4.png";
import image12 from "../assets/image copy 5.png";
import image13 from "../assets/image copy 6.png";
import image14 from "../assets/image copy 7.png";
import image15 from "../assets/image copy 8.png";
import image16 from "../assets/image copy 9.png";
import image17 from "../assets/image copy 10.png";
import image18 from "../assets/image copy 11.png";
import image19 from "../assets/image copy 12.png";
import image20 from "../assets/image copy 13.png";
import image22 from "../assets/illustration (5).png";

const Blog = () => {
  return (
    <div>
      <div id="bg2" className="mb-25">
        <h1 className="text-7xl mb-10 text-white font-bold text-center pt-50">
          Blog
        </h1>
        <p className="text-white text-xl mb-15 text-center">
          Thoughts, trends and up-to-date news in search and digital marketing.
          Subsribe to our blog <br />
          and receive latest news weekly.
        </p>
        <div className="flex items-center w-[600px] gap-2 justify-center border-2 border-white mx-auto rounded-xl">
          <input
            className="py-3 px-5 pr-10 bg-gray-900 outline-none w-[80%] rounded-2xl text-white "
            type="text"
            placeholder="Search the blog"
          />
          <button className="bg-[#7772F1] text-white py-3 px-8 rounded-xl">
            Search
          </button>
        </div>
      </div>

      <section className="w-[85%] pb-20 border-b border-b-[#E5E8ED] mb-15 m-auto">
        <div className="grid grid-cols-2 gap-8">
          <div className="">
            <img className="w-full" src={image10} alt="" />
            <h1 className="font-bold text-2xl mt-4">
              How to Maximize Your ROI Through Scientific SEM?
            </h1>
            <h1 className="text-blue-500 font-bold mt-2">Read more</h1>
          </div>
          <div className="">
            <img className="w-full" src={image11} alt="" />
            <h1 className="font-bold text-2xl mt-4">
              The Basics of Blogging Search Engine Optimization.
            </h1>
            <h1 className="text-blue-500 font-bold mt-2">Read more</h1>
          </div>
        </div>
      </section>

      <section className="w-[85%] m-auto">
        <div className="flex gap-20 justify-between ">
          <div className="grid grid-cols-2 w-[65%] gap-8">
            <div className="">
              <img className="w-full" src={image12} alt="" />
              <h1 className="font-bold text-2xl mt-4">
                Digital Marketing Game: What
                <br /> Stay Ahead?
              </h1>
              <p className="mt-3 text-[#424551]  mb-5 font-bold">
                Nunc nulla vestibulum nunc quam arcu tristique <br /> convallis.
                Posuere augue pellentesque mauris gravida...
              </p>
              <span className="text-blue-500 text-xl font-bold">Read more</span>
            </div>
            <div className="">
              <img className="w-full" src={image13} alt="" />
              <h1 className="font-bold text-2xl mt-4">
                How to Evaluate and Compare <br /> Today.
              </h1>
              <p className="mt-3 text-[#424551]  mb-5 font-bold">
                Eu donec pellentesque et aliquet. Fringilla morbi etiam <br />{" "}
                turpis nisl nunc, quis sagittis ut. Pulvinar amet vitae..
              </p>
              <span className="text-blue-500 text-xl font-bold">Read more</span>
            </div>
            <div className="">
              <img className="w-full" src={image14} alt="" />
              <h1 className="font-bold text-2xl mt-4">
                The Best Practices to <br /> Website for Mobile.
              </h1>
              <p className="mt-3 text-[#424551]  mb-5 font-bold">
                Pharetra, ullamcorper iaculis viverra parturient sed id <br />{" "}
                sed. Convallis proin dignissim lacus, purus gravida...
              </p>
              <span className="text-blue-500 text-xl font-bold">Read more</span>
            </div>
            <div className="">
              <img className="w-full" src={image15} alt="" />
              <h1 className="font-bold text-2xl mt-4">
                10 Seriously Underused Paid <br /> Strategies.
              </h1>
              <p className="mt-3 text-[#424551]  mb-5 font-bold">
                Euismod congue faucibus diam etiam diam netus vitae <br />{" "}
                ornare vitae. Cursus sollicitudin posuere venenatis...
              </p>
              <span className="text-blue-500 text-xl font-bold">Read more</span>
            </div>
            <div className="">
              <img className="w-full" src={image16} alt="" />
              <h1 className="font-bold text-2xl mt-4">
                How to Create Content That Gets Linked and Shared.
              </h1>
              <p className="mt-3 text-[#424551]  mb-5 font-bold">
                How to Create Content That Gets Linked <br /> and Shared.
              </p>
              <span className="text-blue-500 text-xl font-bold">Read more</span>
            </div>
            <div className="">
              <img className="w-full" src={image17} alt="" />
              <h1 className="font-bold text-2xl mt-4">
                Digital Marketing Game: What You Need to Know to <br /> Stay
                Ahead?
              </h1>
              <p className="mt-3 text-[#424551]  mb-5 font-bold">
                Nunc nulla vestibulum nunc quam arcu tristique <br /> convallis.
                Posuere augue pellentesque mauris gravida...
              </p>
              <span className="text-blue-500 text-xl font-bold">Read more</span>
            </div>
          </div>
          <div className="w-[35%]">
            <h1 className="text-[#1E212C] font-bold mb-8 text-2xl">
              Blog Categories
            </h1>
            <div className="flex items-center mb-6 justify-between">
              <h1 className="text-xl font-bold ">All</h1>
              <p className="text-[#424551] font-bold mb-3">25</p>
            </div>
            <div className="flex items-center mb-6 justify-between">
              <h1 className="text-xl font-bold ">Media & Press</h1>
              <p className="text-[#424551] font-bold mb-3">3</p>
            </div>
            <div className="flex items-center mb-6 justify-between">
              <h1 className="text-xl font-bold ">Ad Tips</h1>
              <p className="text-[#424551] font-bold mb-3">7</p>
            </div>
            <div className="flex items-center mb-6 justify-between">
              <h1 className="text-xl font-bold text-[#7772F1]">Marketing</h1>
              <p className="text-[#424551] font-bold mb-3">25</p>
            </div>
            <div className="flex items-center mb-6 justify-between">
              <h1 className="text-xl font-bold">SEO</h1>
              <p className="text-[#424551] font-bold mb-3">9</p>
            </div>
            <div className="flex items-center mb-12 justify-between">
              <h1 className="text-xl font-bold">Paid Search</h1>
              <p className="text-[#424551] font-bold mb-3">2</p>
            </div>
            <h1 className="text-[#1E212C] font-bold text-3xl mb-6">
              Now Trending
            </h1>
            <div className="flex mb-8 items-center gap-5">
              <img className="w-25 h-28 rounded-2xl" src={image18} alt="" />
              <div className="">
                <p className="text-[#787A80] font-bold mb-2 ">July 5, 2020</p>
                <h1 className="text-[#1E212C] font-bold">
                  5 Surprising Ways to Combine <br /> Content Marketing with PPC
                </h1>
              </div>
            </div>
            <div className="flex mb-8 items-center gap-5">
              <img className="w-25 h-28 rounded-2xl" src={image19} alt="" />
              <div className="">
                <p className="text-[#787A80] font-bold mb-2 ">April 9, 2020</p>
                <h1 className="text-[#1E212C] font-bold">
                  Why SEO Is All About Content Marketing?
                </h1>
              </div>
            </div>
            <div className="flex mb-15 items-center gap-5">
              <img className="w-25 h-28 rounded-2xl" src={image20} alt="" />
              <div className="">
                <p className="text-[#787A80] font-bold mb-2 ">March 12, 2020</p>
                <h1 className="text-[#1E212C] font-bold">
                  10 tips for a small business <br /> digital marketing strategy
                </h1>
              </div>
            </div>
            <div className="">
              <h1 className="text-[#1E212C] text-4xl font-bold mb-6">Tags</h1>
              <div className="flex items-center gap-3 flex-wrap">
                <span className="border-gray-400 hover:bg-[#7772F1] hover:text-white border text-[#424551] px-5 font-bold py-2.5 rounded-2xl">
                  #tips&tricks
                </span>
                <span className="border-gray-400 hover:bg-[#7772F1] hover:text-white border text-[#424551] px-5 font-bold py-2.5 rounded-2xl">
                  #strategy
                </span>
                <span className="border-gray-400 hover:bg-[#7772F1] hover:text-white border text-[#424551] px-5 font-bold py-2.5 rounded-2xl">
                  #SMM
                </span>
                <span className="border-gray-400 hover:bg-[#7772F1] hover:text-white border text-[#424551] px-5 font-bold py-2.5 rounded-2xl">
                  #business
                </span>
                <span className="border-gray-400 hover:bg-[#7772F1] hover:text-white border text-[#424551] px-5 font-bold py-2.5 rounded-2xl">
                  #PPC
                </span>
                <span className="border-gray-400 hover:bg-[#7772F1] hover:text-white border text-[#424551] px-5 font-bold py-2.5 rounded-2xl">
                  #targeting
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="flex mt-10 mb-25 gap-8 items-center w-[85%]">
          <button className="py-2 rounded-xl px-4 border border-[#7772F1] text-[#7772F1] hover:bg-[#7772F1] hover:text-white">
            1
          </button>
          <button className="py-2 rounded-xl px-4 border border-[#7772F1] text-[#7772F1] hover:bg-[#7772F1] hover:text-white">
            2
          </button>
          <button className="py-2 rounded-xl px-4 border border-[#7772F1] text-[#7772F1] hover:bg-[#7772F1] hover:text-white">
            3
          </button>
          <button className="py-2 rounded-xl px-4 border border-[#7772F1] text-[#7772F1] hover:bg-[#7772F1] hover:text-white">
            4
          </button>
          <span className="font-bold text-[#7772F1]">Next →</span>
        </div>
      </section>

      <section className="bg-[#F4F5F6] py-25">
        <div className="w-[85%] m-auto flex items-center justify-between ">
          <div className="">
            <h1 className="text-4xl font-bold mb-5">Subsribe to our blog</h1>
            <p className="text-[#424551] font-bold mb-10">
              And receive latest trends in search, marketing, <br /> digital and
              news.
            </p>
            <h1 className="font-bold">Email</h1>
            <div className="flex mt-5 mb-7 items-center rounded-xl justify-between bg-white border border-gray-700">
              <input
                className="rounded-xl outline-none py-3 px-5"
                type="email"
                placeholder="Your working email"
              />
              <button className="bg-[#7772F1] text-white px-5 py-3 rounded-xl">
                Subscribe
              </button>
            </div>
            <div className="flex items-center gap-4">
              <input className="w-4 h-4" type="checkbox" />
              <span className="text-[#424551] font-bold">
                I agree to from Createx SEO Agency.
              </span>
            </div>
          </div>
          <img src={image22} alt="" />
        </div>
      </section>
    </div>
  );
};

export default Blog;
