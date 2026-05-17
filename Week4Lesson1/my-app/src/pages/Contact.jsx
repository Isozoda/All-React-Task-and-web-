import React from "react";
import image2 from "../assets/image copy 14.png";
import image3 from "../assets/image copy 15.png";
import image4 from "../assets/image copy 16.png";
import image5 from "../assets/image copy 17.png";
import image6 from "../assets/image copy 18.png";
import image7 from "../assets//Illustration (6).png";

const Contact = () => {
  return (
    <>
      <div id="bg2">
        <h1 className="text-7xl text-white font-bold text-center py-50">
          Contacts
        </h1>
        <div className="grid grid-cols-4 w-[80%] m-auto">
          <div className="p-5  border-r border-r-[#DADBDD80]">
            <div className="flex items-start gap-3 ">
              <img className="w-10 h-10" src={image2} alt="" />
              <div className="">
                <h1 className="font-bold mb-2">Visit us</h1>
                <h1 className="font-bold">
                  2464 Royal Ln. Mesa, <br />
                  New Jersey 45463, USA <br />
                  <span className="text-[#7772F1]"> See on the map</span>
                </h1>
              </div>
            </div>
          </div>
          <div className="p-5  border-r border-r-[#DADBDD80]">
            <div className="flex items-start gap-3 ">
              <img className="w-10 h-10" src={image3} alt="" />
              <div className="">
                <h1 className="font-bold mb-2">Call us</h1>
                <h1 className="font-bold">
                  (405) 555-0128 <br /> (603) 555-0123
                </h1>
              </div>
            </div>
          </div>
          <div className="p-5  border-r border-r-[#DADBDD80]">
            <div className="flex items-start gap-3 ">
              <img className="w-10 h-10" src={image4} alt="" />
              <div className="">
                <h1 className="font-bold mb-2">Talk to us</h1>
                <h1 className="font-bold">hello@createx.com</h1>
              </div>
            </div>
          </div>
          <div className="p-5  border-r border-r-[#DADBDD80]">
            <div className="flex items-start gap-3 ">
              <img className="w-10 h-10" src={image5} alt="" />
              <div className="">
                <h1 className="font-bold mb-2">Working Hours</h1>
                <h1 className="font-bold">
                  Mon-Fri: 9 am — 6 pm <br />
                  Sat-Sun: days off
                </h1>
              </div>
            </div>
          </div>
        </div>
      </div>
      <section className="w-[85%] m-auto mb-40">
        <div className="flex items-center justify-between">
          <div className="">
            <h1 className="text-[#1E212C] font-bold mb-5 text-5xl">
              Ready to get started?
            </h1>
            <div className="">
              <p className="text-[#424551] font-bold mb-4">Services</p>
              <div className="flex items-center gap-3 mb-10">
                <span className="text-[#787A80] border hover:bg-[#7772F1] hover:text-white border-[#D7DADD] font-bold py-2 px-4 rounded-xl">
                  Social Media
                </span>
                <span className="text-[#787A80] border hover:bg-[#7772F1] hover:text-white border-[#D7DADD] font-bold py-2 px-4 rounded-xl">
                  SEO
                </span>
                <span className="text-[#787A80] border hover:bg-[#7772F1] hover:text-white border-[#D7DADD] font-bold py-2 px-4 rounded-xl">
                  Research
                </span>
                <span className="text-[#787A80] border hover:bg-[#7772F1] hover:text-white border-[#D7DADD] font-bold py-2 px-4 rounded-xl">
                  Content & PR
                </span>
                <span className="text-[#787A80] border hover:bg-[#7772F1] hover:text-white border-[#D7DADD] font-bold py-2 px-4 rounded-xl">
                  Payed Traffic
                </span>
              </div>
            </div>
            <div className="flex mb-8 items-center gap-8 ">
              <div className="">
                <p className="text-[#424551] font-bold mb-2 ">First Name*</p>
                <input
                  className="py-2.5 bg-[#F4F5F6] w-70 px-4 border border-[#D7DADD] rounded-xl"
                  type="text"
                  placeholder="Your first name"
                />
              </div>
              <div className="">
                <p className="text-[#424551] font-bold mb-2 ">Last Name*</p>
                <input
                  className="py-2.5 bg-[#F4F5F6] w-70 px-4 border border-[#D7DADD] rounded-xl"
                  type="text"
                  placeholder="Your last name"
                />
              </div>
            </div>
            <div className="flex mb-8 items-center gap-8 ">
              <div className="">
                <p className="text-[#424551] font-bold mb-2 ">Email*</p>
                <input
                  className="py-2.5 bg-[#F4F5F6] w-70 px-4 border border-[#D7DADD] rounded-xl"
                  type="email"
                  placeholder="Your working email"
                />
              </div>
              <div className="">
                <p className="text-[#424551] font-bold mb-2 ">Phone*</p>
                <input
                  className="py-2.5 bg-[#F4F5F6] w-70 px-4 border border-[#D7DADD] rounded-xl"
                  type="number"
                  placeholder="Your phone number"
                />
              </div>
            </div>
            <div className="flex mb-8 items-center gap-8 ">
              <div className="">
                <p className="text-[#424551] font-bold mb-2 ">Company</p>
                <input
                  className="py-2.5 bg-[#F4F5F6] w-70 px-4 border border-[#D7DADD] rounded-xl"
                  type="text"
                  placeholder="Your company name"
                />
              </div>
              <div className="">
                <p className="text-[#424551] font-bold mb-2 ">Position</p>
                <input
                  className="py-2.5 bg-[#F4F5F6] w-70 px-4 border border-[#D7DADD] rounded-xl"
                  type="text"
                  placeholder="Your position"
                />
              </div>
            </div>
            <div className="mb-10">
              <p className="text-[#424551] font-semibold mb-6 ">
                Approx. budget
              </p>
              <img className="w-150" src={image6} alt="" />
            </div>
            <div className="mb-12">
              <p className="text-[#424551] font-semibold mb-3">
                Additional Details
              </p>
              <textarea
                className="pt-2.5 px-4 outline-none w-full min-h-30 max-h-30 h-30 border border-[#D7DADD] rounded-xl"
                placeholder="Your message"
              ></textarea>
            </div>
            <div className="flex items-center gap-15">
              <div className="flex items-start gap-3 ">
                <input className="mt-2" type="checkbox" />
                <p className="text-[#424551] font-bold ">
                  I agree to receive communications from <br /> Createx SEO
                  Agency
                </p>
              </div>
              <button className="bg-[#7772F1] text-white py-2.5 px-6 rounded-xl">Request a proposal</button>
            </div>
          </div>
          <img src={image7} alt="" />
        </div>
      </section>
    </>
  );
};

export default Contact;
