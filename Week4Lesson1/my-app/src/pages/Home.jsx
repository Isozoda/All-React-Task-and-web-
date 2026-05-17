import React from "react";
import "../App.css";
import playVidio from "../assets/play-video.png";
import imageLeft from "../assets/illustration.png";
import image5 from "../assets/ic-chart.png";
import image6 from "../assets/image copy.png";
import clientLogo from "../assets/client-logo.png";
import clientLogo2 from "../assets/client-logo (1).png";
import clientLogo3 from "../assets/client-logo (2).png";
import clientLogo4 from "../assets/client-logo (3).png";
import clientLogo5 from "../assets/client-logo (4).png";
import clientLogo6 from "../assets/client-logo (5).png";
import personsImage from "../assets/image (1).png";
import circle2 from "../assets/circle-progress.png";
import circle3 from "../assets/circle-progress (1).png";
import circle4 from "../assets/circle-progress (2).png";
import circle5 from "../assets/circle-progress (3).png";
import workflowImage from "../assets/illustration (1).png";
import workflowImage2 from "../assets/illustration (2).png";
import faqImage from "../assets/illustration (3).png";
import fitsImage from "../assets/image copy 2.png";
import image8 from "../assets/illustration (4).png";
import profile from "../assets/image (2).png";
import image10 from "../assets/image copy 3.png";
import image11 from "../assets/image copy 4.png";
import logo5 from "../assets/client-logo (6).png";
import logo6 from "../assets/features.png";
import logo8 from "../assets/features (1).png";
import logo7 from "../assets/client-logo (7).png";
import logo9 from "../assets/image copy 20.png";
import logo11 from "../assets/image copy 21.png";

const Home = () => {
  return (
    <>
      <div id="bg1" className="mb-20">
        <div className="flex justify-between w-[90%] m-auto items-center">
          <div className="">
            <h1 className=" font-bold text-7xl mb-15 text-white">
              Best <span className="text-[#7772F1]">SEO & Marketing </span>{" "}
              <br /> Solutions for You
            </h1>
            <div className="flex gap-15 items-center">
              <button className="font-bold py-3 px-8 border border-white rounded-2xs text-white">
                Get a free analysis
              </button>
              <img src={playVidio} alt="" />
            </div>
          </div>
          <img src={imageLeft} alt="" />
        </div>
        <div className="flex mt-15 items-center justify-between w-[80%] m-auto ">
          <div className="flex items-center gap-2">
            <img src={image5} alt="" />
            <p className="text-xl text-white font-bold ">
              SEO Content Strategy
            </p>
          </div>
          <div className="flex items-center gap-2">
            <img src={image5} alt="" />
            <p className="text-xl text-white font-bold ">
              SEO Content Strategy
            </p>
          </div>
          <div className="flex items-center gap-2">
            <img src={image5} alt="" />
            <p className="text-xl text-white font-bold ">
              SEO Content Strategy
            </p>
          </div>
        </div>
      </div>

      <section className="w-[90%] m-auto flex items-center justify-between mb-20">
        <p className="text-[#1E212C] font-bold text-3xl ">
          Createx SEO Agency is a full-service digital <br /> marketing agency.
          We help businesses make more <br /> money through a wealth
          of performance data and <br />
          market research. We create science-based SEO <br /> strategies
          to empower our clients.
        </p>
        <div className="grid grid-cols-2 gap-10">
          <div className="flex items-center gap-3">
            <img src={image6} alt="" />
            <p className="font-semibold text-[#424551] ">
              Top SEO Companies <br />
              2020 by Clutch
            </p>
          </div>
          <div className="flex items-center gap-3">
            <img src={image6} alt="" />
            <p className="font-semibold text-[#424551] ">
              Top Digital Marketing <br /> Agency 2019 by <br /> UpCity
            </p>
          </div>
          <div className="flex items-center gap-3">
            <img src={image6} alt="" />
            <p className="font-semibold text-[#424551] ">
              Official Member 2020 <br /> by Forbes Agency <br /> Council
            </p>
          </div>
          <div className="flex items-center gap-3">
            <img src={image6} alt="" />
            <p className="font-semibold text-[#424551] ">
              Top SEO Companies <br /> 2020 by Top <br /> Developers
            </p>
          </div>
        </div>
      </section>

      <section className="w-[90%] m-auto mb-25">
        <div className="grid grid-cols-6 justify-between">
          <img src={clientLogo} alt="" />
          <img src={clientLogo2} alt="" />
          <img src={clientLogo3} alt="" />
          <img src={clientLogo4} alt="" />
          <img src={clientLogo5} alt="" />
          <img src={clientLogo6} alt="" />
        </div>
      </section>

      <section className="w-[90%] m-auto mb-30">
        <div className="flex items-center justify-between ">
          <div className="">
            <h1 className="text-[#1E212C] font-bold text-5xl mb-10">
              Createx Agency{" "}
            </h1>
            <p className="text-[#787A80] font-bold mb-12">
              Lacus ac mollis vitae viverra. Tincidunt est, feugiat montes,{" "}
              <br />
              viverra ullamcorper mi dui, nulla pharetra. Sapien urna nullam
              elit <br />
              diam mauris orci. Volutpat quam tempus justo, aliquam. Tortor{" "}
              <br />
              ultrices mattis eget orci eu nisi sed augue odio. Et senectus
              risus, <br />
              pharetra, tristique libero. Dolor risus ac quam dictum mattis{" "}
              <br />
              ultrices laoreet sapien. Feugiat lacus, suscipit eu sociis et quis{" "}
              <br />
              hendrerit. Cras at ac magna ultricies orci.
            </p>
            <button className="bg-[#7772F1] text-white py-2 px-8">
              More about us
            </button>
          </div>
          <img src={personsImage} alt="" />
        </div>
      </section>

      <section className="w-[50%] m-auto mb-30">
        <div className="grid grid-cols-4 gap-15">
          <div className="text-center">
            <img className="mb-5" src={circle2} alt="" />
            <p>Years of experience</p>
          </div>
          <div className="text-center">
            <img className="mb-5" src={circle3} alt="" />
            <p>Awards</p>
          </div>
          <div className="text-center">
            <img className="mb-5" src={circle4} alt="" />
            <p>Projects</p>
          </div>
          <div className="text-center">
            <img className="mb-5" src={circle5} alt="" />
            <p>Happy clients</p>
          </div>
        </div>
      </section>

      <section className="w-[90%] m-auto mb-5">
        <h1 className="text-[#1E212C] font-bold mb-15 text-center text-5xl">
          Our services
        </h1>
        <div className="grid grid-cols-5 gap-5">
          <button className="text-[#7772F1] py-3 px-15 border border-[#7772F1] rounded-xl">
            Social Media
          </button>
          <button className="hover:text-[#7772F1] hover:py-3 hover:px-15 hover:border text-[#9A9CA5] font-bold hover:border-[#7772F1] hover:rounded-xl">
            SEO
          </button>
          <button className="hover:text-[#7772F1] hover:py-3 hover:px-15 hover:border text-[#9A9CA5] font-bold hover:border-[#7772F1] hover:rounded-xl">
            Research
          </button>
          <button className="hover:text-[#7772F1] hover:py-3 hover:px-15 hover:border text-[#9A9CA5] font-bold hover:border-[#7772F1] hover:rounded-xl">
            Content & PR
          </button>
          <button className="hover:text-[#7772F1] hover:py-3 hover:px-15 hover:border text-[#9A9CA5] font-bold hover:border-[#7772F1] hover:rounded-xl">
            Payed Traffic
          </button>
        </div>
      </section>

      <section className="w-[90%] m-auto mb-30">
        <div className="flex items-center justify-between">
          <div className="">
            <h1 className="text-[#1E212C] font-bold text-4xl mb-10">
              Complete Worflow For Any <br /> SEO Professional
            </h1>
            <p className="text-[#787A80] font-bold mb-3">
              Aenean enim tellus morbi nisl vulputate dictumst.
            </p>
            <p className="text-[#787A80] font-bold mb-3">
              Nibh sapien volutpat lacus augue.
            </p>
            <p className="text-[#787A80] font-bold mb-3">
              Vel in amet, placerat adipiscing est pharetra.
            </p>
            <p className="text-[#787A80] font-bold mb-3">
              Gravida ornare sit in et ut sit sem id.
            </p>
            <p className="text-[#787A80] font-bold mb-3">
              Ultrices pellentesque dictum enim egestas ac diam.
            </p>
            <p className="text-[#787A80] font-bold mb-12">
              Sit semper enim senectus integer ut turpis et.
            </p>
            <div className="flex items-center gap-5">
              <button className="text-[#7772F1] font-bold border border-[#7772F1] py-2 px-8 rounded-xl">
                Learn more
              </button>
              <button className="bg-[#7772F1] text-white py-2 px-8 rounded-xl">
                Try SEO toolkit
              </button>
            </div>
          </div>
          <img src={workflowImage} alt="" />
        </div>
      </section>

      <section className="bg-[#1E212C] mb-35 text-white">
        <div className="flex items-center justify-between w-[90%] m-auto py-15">
          <img src={workflowImage2} alt="" />
          <div className="">
            <h1 className="text-4xl mb-5 font-bold">
              Get a Free SEO Analysis!
            </h1>
            <div className="flex mb-6 items-center gap-8">
              <div className="">
                <h1 className="font-bold mb-2">Name</h1>
                <input
                  className="py-3 px-4 rounded-lg bg-[#2C2F3A] text-white"
                  type="text"
                  placeholder="Your name"
                />
              </div>
              <div className="">
                <h1 className="font-bold mb-2">Email</h1>
                <input
                  className="py-3 px-4 rounded-lg bg-[#2C2F3A] text-white"
                  type="text"
                  placeholder="Your working email"
                />
              </div>
            </div>
            <div className="mb-12">
              <h1 className="font-bold mb-2">Your website URL</h1>
              <input
                className="py-3 px-4 rounded-lg bg-[#2C2F3A] w-115 text-white"
                type="text"
                placeholder="https://yourwebsite.com"
              />
            </div>
            <div className="flex items-center gap-17">
              <div className="flex gap-3 items-start">
                <input className="mt-2 w-4 h-4" type="checkbox" />
                <p>
                  I agree to receive communications from <br />
                  Createx SEO Agency
                </p>
              </div>
              <button className="bg-[#7772F1] text-white py-2 px-5 rounded-xl">
                Get a free
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="w-[90%] m-auto mb-30">
        <div className="flex items-center justify-between">
          <div className="">
            <h1 className="text-4xl mb-10 font-bold text-[#1E212C]">
              Freequently Ask Questions
            </h1>
            <p className="text-[#1E212C] font-bold mb-3">
              Aliquet lectus urna viverra in odio?
            </p>
            <p className="text-[#787A80] font-bold mb-6 ">
              Adipiscing nunc arcu enim elit mattis eu placerat proin. Imperdiet{" "}
              <br />
              elementum faucibus dignissim purus. Fusce parturient diam magna{" "}
              <br />
              ullamcorper morbi semper massa ac facilisis.
            </p>
            <p className="text-[#1E212C] font-bold mb-3">
              Orci commodo, viverra orci mollis ut euismod?
            </p>
            <p className="text-[#1E212C] font-bold mb-3">
              Sagittis vitae facilisi rutrum amet mauris quisque vel convallis?
            </p>
            <p className="text-[#1E212C] font-bold mb-10">
              In id dolor quis nunc, urna hendrerit pharetra?
            </p>
            <button className="bg-[#7772F1] text-white py-2 px-5 rounded-xl">
              Discover more
            </button>
          </div>
          <img src={faqImage} alt="" />
        </div>
      </section>

      <section className="bg-[#F4F5F6] py-20 m-auto mb-15">
        <h1 className="text-[#1E212C] w-[90%] m-auto font-bold mb-15 text-5xl">
          Read our clients' case studies
        </h1>
        <div className="grid w-[90%] m-auto grid-cols-3 gap-8">
          <div className="shadow-xl p-10">
            <img src={logo5} alt="" />
            <p className="text-[#1E212C] font-bold pb-5 mb-5 border-b border-b-[#DADBDD80] mt-3">
              Charity organisation
            </p>
            <p className="text-[#787A80] font-bold mb-18">
              Createx SEO Agency helped National Inc. <br />
              increase their MQL to SQL conversion rate <br />
              by 300%.
            </p>
            <img src={logo6} alt="" />
          </div>
          <div id="imagessBg" className="shadow-xl p-10">
            <img src={logo11} alt="" />
            <p className="text-white font-bold pb-5 mb-5 border-b border-b-[#DADBDD80] mt-3">
              Oil and natural resources
            </p>
            <p className="text-white font-bold mb-18">
              With an advanced A/B testing and usability <br /> analysis, Createx SEO
              Agency helps Del Mar <br /> see a 400% increase in conversion rate.
            </p>
            <img src={logo9} alt="" />
          </div>
          <div className="shadow-xl p-10">
            <img src={logo7} alt="" />
            <p className="text-[#1E212C] font-bold pb-5 mb-5 border-b border-b-[#DADBDD80] mt-3">
              Personal care
            </p>
            <p className="text-[#787A80] font-bold mb-18">
              We helped Sunset company break through a <br /> noisy industry and
              better understand their <br /> buyer's journey.
            </p>
            <img src={logo8} alt="" />
          </div>
        </div>
        <div className="flex items-center mt-20 justify-center gap-10">
          <h1 className="text-3xl font-bold text-[#1E212C]">Explore more case studies</h1>
          <button className="bg-[#7772F1] text-white py-2.5 px-10 rounded-xl">View all case studies</button>
        </div>
      </section>

      <section className="w-[90%] m-auto mb-30">
        <h1 className="text-4xl text-center mb-14 font-bold text-[#1E212C]">
          Our benefits
        </h1>
        <div className="flex items-center justify-between">
          <div className="">
            <div className="text-center border border-[#E5E8ED] rounded-xl py-10 px-12 mb-6">
              <img className="mb-4 ml-40" src={fitsImage} alt="" />
              <h1 className="text-xl font-bold text-[#1E212C] mb-2">
                Social Advertising Experts
              </h1>
              <p className="">
                Culpa nostrud commodo ea consequat aliquip <br />
                reprehenderit. Veniam velit nostrud aliquip <br />
                sunt.
              </p>
            </div>
            <div className="text-center border border-[#E5E8ED] rounded-xl py-10 px-12 mb-6">
              <img className="mb-4 ml-40" src={fitsImage} alt="" />
              <h1 className="text-xl font-bold text-[#1E212C] mb-2">
                ROI Focused Campaigns
              </h1>
              <p className="">
                Cursus sit eu viverra suspendisse eu quisque <br /> enim est
                tortor. Mauris ornare convallis nisi <br /> diam imperdiet.
              </p>
            </div>
            <div className="text-center border border-[#E5E8ED] rounded-xl py-10 px-12 mb-6">
              <img className="mb-4 ml-40" src={fitsImage} alt="" />
              <h1 className="text-xl font-bold text-[#1E212C] mb-2">
                Monthly Reporting
              </h1>
              <p className="">
                Aenean urna dictum adipiscing nec, cras <br /> quisque. Nunc in
                odio ultricies ornare ornare <br /> nunc venenatis mauris.
              </p>
            </div>
          </div>
          <img src={image8} alt="" />
          <div className="">
            <div className="text-center border border-[#E5E8ED] rounded-xl py-10 px-12 mb-6">
              <img className="mb-4 ml-40" src={fitsImage} alt="" />
              <h1 className="text-xl font-bold text-[#1E212C] mb-2">
                Quality Customer Service
              </h1>
              <p className="">
                Sed nunc scelerisque ipsum accumsan, proin <br />
                nunc euismod purus. Dictum tortor, <br /> pellentesque vel
                integer amet.
              </p>
            </div>
            <div className="text-center border border-[#E5E8ED] rounded-xl py-10 px-12 mb-6">
              <img className="mb-4 ml-40" src={fitsImage} alt="" />
              <h1 className="text-xl font-bold text-[#1E212C] mb-2">
                Complete SEO Transparency
              </h1>
              <p className="">
                Culpa nostrud commodo ea consequat aliquip <br /> reprehenderit.
                Ve niam velit nostrud aliquip <br /> sunt.
              </p>
            </div>
            <div className="text-center border border-[#E5E8ED] rounded-xl py-10 px-12 mb-6">
              <img className="mb-4 ml-40" src={fitsImage} alt="" />
              <h1 className="text-xl font-bold text-[#1E212C] mb-2">
                We're a True Partner
              </h1>
              <p className="">
                Quis sed malesuada tincidunt amet, vitae mi <br /> justo
                elementum eu. Dui gravida id elementum <br /> dolor sed
                elementum, risus.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="w-[90%] m-auto mb-42">
        <h1 className="text-4xl text-center mb-14 font-bold text-[#1E212C]">
          Flexible pricing plans
        </h1>
        <div className="flex items-center justify-center mb-15 gap-5">
          <button className="bg-[#7772F1] text-white py-3 px-16 rounded-4xl">
            Monthly
          </button>
          <button className="border border-[#7772F1] text-[#7772F1] py-3 px-16 rounded-4xl">
            Yearly Off
          </button>
        </div>

        <div className="grid grid-cols-3 gap-8">
          <div className="border border-[#7772F166] text-center rounded-xl py-10 px-6">
            <h1 className="text-3xl font-bold mb-2.5 text-[#1E212C]">Basic</h1>
            <h1 className="text-[#7772F1] font-bold border-b border-b-[#DADBDD80] text-5xl pb-4 mb-6">
              $24/mon
            </h1>
            <p className="text-[#1E212C] font-semibold mb-3 text-xl">
              Advanced Analytics
            </p>
            <p className="text-[#1E212C] font-semibold mb-3 text-xl">
              Change Management
            </p>
            <p className="text-[#1E212C] font-semibold mb-3 text-xl">
              Corporate Finance
            </p>
            <p className="text-[#1E212C] font-semibold mb-3 text-xl">
              One Way Link Building
            </p>
            <p className="text-[#1E212C] font-semibold mb-3 text-xl">
              Social Media Marketing
            </p>
            <p className="text-[#9A9CA5] font-semibold mb-3 text-xl">
              Strategy & Marketing
            </p>
            <p className="text-[#9A9CA5] font-semibold mb-3 text-xl">
              Information Technology
            </p>
            <button className="border border-[#7772F1] text-[#7772F1] py-3 px-8 rounded-xl mt-6">
              Choose plan
            </button>
          </div>

          <div className="bg-[#1E212C] text-white text-center rounded-xl py-10 px-6">
            <h1 className="text-3xl font-bold mb-2.5 text-[#FFFFFF]">
              Optimal
            </h1>
            <h1 className="text-[#03CEA4] font-bold border-b border-b-[#DADBDD80] text-5xl pb-4 mb-6">
              $64/mon
            </h1>
            <p className="text-[#FFFFFF] font-semibold mb-3 text-xl">
              Advanced Analytics
            </p>
            <p className="text-[#FFFFFF] font-semibold mb-3 text-xl">
              Change Management
            </p>
            <p className="text-[#FFFFFF] font-semibold mb-3 text-xl">
              Corporate Finance
            </p>
            <p className="text-[#FFFFFF] font-semibold mb-3 text-xl">
              One Way Link Building
            </p>
            <p className="text-[#FFFFFF] font-semibold mb-3 text-xl">
              Social Media Marketing
            </p>
            <p className="text-[#FFFFFF] font-semibold mb-3 text-xl">
              Strategy & Marketing
            </p>
            <p className="text-[#9A9CA5] font-semibold mb-3 text-xl">
              Information Technology
            </p>
            <button className="bg-[#7772F1] py-3 px-8 rounded-xl mt-6 text-white">
              Choose plan
            </button>
          </div>

          <div className="border border-[#7772F166] text-center rounded-xl py-10 px-6">
            <h1 className="text-3xl font-bold mb-2.5 text-[#1E212C]">
              Premium
            </h1>
            <h1 className="text-[#7772F1] font-bold border-b border-b-[#DADBDD80] text-5xl pb-4 mb-6">
              $98/mon
            </h1>
            <p className="text-[#1E212C] font-semibold mb-3 text-xl">
              Advanced Analytics
            </p>
            <p className="text-[#1E212C] font-semibold mb-3 text-xl">
              Change Management
            </p>
            <p className="text-[#1E212C] font-semibold mb-3 text-xl">
              Corporate Finance
            </p>
            <p className="text-[#1E212C] font-semibold mb-3 text-xl">
              One Way Link Building
            </p>
            <p className="text-[#1E212C] font-semibold mb-3 text-xl">
              Social Media Marketing
            </p>
            <p className="text-[#9A9CA5] font-semibold mb-3 text-xl">
              Strategy & Marketing
            </p>
            <p className="text-[#9A9CA5] font-semibold mb-3 text-xl">
              Information Technology
            </p>
            <button className="border border-[#7772F1] text-[#7772F1] py-3 px-8 rounded-xl mt-6">
              Choose plan
            </button>
          </div>
        </div>
      </section>

      <section className="w-[80%] m-auto mb-42">
        <h1 className="text-3xl font-bold text-center mb-12">
          What our clients say
        </h1>
        <div className="flex items-center gap-50">
          <div className="">
            <p className="text-[#424551] font-semibold mb-6 text-xl">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Justo,
              amet lectus quam <br /> viverra mus lobortis fermentum amet, eu.
              Pulvinar eu sed purus facilisi. Vitae id turpis <br /> tempus
              ornare turpis quis non. Congue tortor in euismod vulputate etiam
              eros. <br /> Pulvinar neque pharetra arcu diam maecenas diam
              integer in.
            </p>
            <div className="flex items-center gap-5">
              <img src={profile} alt="" />
              <div className="">
                <h1 className="text-[#1E212C] font-bold">Courtney Alexander</h1>
                <p className="text-[#787A80] font-bold ">
                  Position, Company name
                </p>
              </div>
            </div>
          </div>
          <button className="hover:bg-[#7772F1] border  border-[#7772F1] text-3xl px-3 pb-2 rounded-[50%] hover:text-white">
            →
          </button>
        </div>
      </section>

      <section className="w-[90%] m-auto mb-32">
        <div className="grid grid-cols-3 gap-8">
          <div className="">
            <h1 className="text-2xl font-bold mb-4">Latest news</h1>
            <p className="text-[#424551] font-semibold mb-15">
              Check more posts in our blog for <br /> featured news and
              advertising <br /> insights
            </p>
            <button className="bg-[#7772F1] py-3 px-8 rounded-xl text-white">
              Go to blog
            </button>
          </div>
          <div className="">
            <img className="h-80" src={image10} alt="" />
            <h1 className="text-xl font-bold mt-4 mb-5">
              How to Maximize Your ROI Through <br /> Scientific SEM?
            </h1>
            <p className="text-[#424551] font-semibold mb-4">
              Vulputate vitae pellentesque scelerisque luctus <br /> consequat
              mattis pellentesque dui odio...
            </p>
            <span className="text-[#1E212C] font-bold text-xl">Read more</span>
          </div>
          <div className="">
            <img className="h-80" src={image11} alt="" />
            <h1 className="text-xl font-bold mt-4 mb-5">
              The Basics of Blogging Search Engine Optimization.
            </h1>
            <p className="text-[#424551] font-semibold mb-4">
              Mauris tincidunt sollicitudin tristique odio eget volutpat.
              Fringilla viverra amet, mi interdum blandit...
            </p>
            <span className="text-[#1E212C] font-bold text-xl">Read more</span>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
