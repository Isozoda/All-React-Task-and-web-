import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import { Parallax, Pagination, Navigation } from "swiper/modules";

import "../App.css";
import { useTranslation } from "react-i18next";
import { Button } from "antd";

import images from "../assets/Frame 1321316970.png";
import watsappimage from "../assets/Long Button Desktop.svg";
import phoneimage from "../assets/Frame 6880.png";
import fishimage from "../assets/image copy 5.png";
import carimage from "../assets/image copy 6.png";
import fishimage2 from "../assets/image copy 7.png";
import fishimage3 from "../assets/image copy 8.png";
import fishimage4 from "../assets/image copy 9.png";
import fishimage5 from "../assets/image copy 10.png";
import fishimage6 from "../assets/image copy 11.png";
import fishimage7 from "../assets/image copy 12.png";
import fishimage8 from "../assets/image copy 13.png";
import fishimage9 from "../assets/image copy 14.png";
import fishimage10 from "../assets/image copy 15.png";
import fishimage11 from "../assets/image copy 16.png";
import fishimage12 from "../assets/image copy 17.png";
import fishimage13 from "../assets/image copy 18.png";

import image5 from "../assets/image copy 19.png";
import image6 from "../assets/image copy 20.png";
import image7 from "../assets/image copy 21.png";
import image8 from "../assets/Group 1321316910.png";
import image9 from "../assets/image copy 22.png";
import image10 from "../assets/image copy 23.png";
import image11 from "../assets/image copy 24.png";
import image12 from "../assets/image copy 25.png";
import image13 from "../assets/image copy 26.png";
import image14 from "../assets/image copy 27.png";
import image15 from "../assets/image copy 28.png";
import image16 from "../assets/image copy 29.png";

import carimage2 from "../assets/Frame 1321317065.png";

import Comp1 from "../components/comp1";
import Comp2 from "../components/comp2";
import Comp3 from "../components/comp3";
import Camp4 from "../components/camp4";
import Comp4 from "../components/comp4";
import Comp5 from "../components/comp5";
import Comp6 from "../components/comp6";

import images8 from "../assets/Rectangle 34624502.svg";
import images9 from "../assets/image copy 35.png";
import images10 from "../assets/image copy 36.png";

const Home = () => {
  const { t, i18n } = useTranslation();
  function TranslateClick(lang) {
    i18n.changeLanguage(lang);
  }
  return (
    <div>
      <Swiper
        style={{
          "--swiper-navigation-color": "#fff",
          "--swiper-pagination-color": "#fff",
        }}
        speed={600}
        parallax={true}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        modules={[Parallax, Pagination, Navigation]}
        className="mySwiper mt-5 mb-5"
      >
        <div
          slot="container-start"
          className="parallax-bg"
          style={{
            "background-image":
              "url(https://swiperjs.com/demos/images/nature-1.jpg)",
          }}
          data-swiper-parallax="-23%"
        ></div>
        <SwiperSlide>
          <div className="title" data-swiper-parallax="-300"></div>
          <div className="flex items-center justify-between">
            <div>
              <div
                className="subtitle h-[30vh] w-150"
                data-swiper-parallax="-200"
              >
                <h1 className=" font-bold md:w-auto w-[60%] md:text-5xl">
                  {t("section1.h1")}
                </h1>
              </div>
              <div className="text" data-swiper-parallax="-100">
                <p className="font-semibold mb-8 w-50">{t("section1.p")}</p>
                <Button>{t("section1.p1")}</Button>
              </div>
            </div>
            <img className="w-126" src={images} alt="" />
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="title" data-swiper-parallax="-300"></div>
          <div className="flex items-center justify-between">
            <div>
              <div
                className="subtitle h-[30vh] w-150"
                data-swiper-parallax="-200"
              >
                <h1 className=" font-bold md:w-auto w-[60%] md:text-5xl">
                  {t("section1.h1")}
                </h1>
              </div>
              <div className="text" data-swiper-parallax="-100">
                <p className="font-semibold mb-8 w-50">{t("section1.p")}</p>
                <Button>{t("section1.p1")}</Button>
              </div>
            </div>
            <img className="w-126" src={images} alt="" />
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="title" data-swiper-parallax="-300"></div>
          <div className="flex items-center justify-between">
            <div>
              <div
                className="subtitle h-[30vh] w-150"
                data-swiper-parallax="-200"
              >
                <h1 className=" font-bold md:w-auto w-[60%] md:text-5xl">
                  {t("section1.h1")}
                </h1>
              </div>
              <div className="text" data-swiper-parallax="-100">
                <p className="font-semibold mb-8 w-50">{t("section1.p")}</p>
                <Button>{t("section1.p1")}</Button>
              </div>
            </div>
            <img className="w-126" src={images} alt="" />
          </div>
        </SwiperSlide>
      </Swiper>
      <section className="grid grid-cols-1 md:grid-cols-3 w-[90%] md:w-[80%] gap-3 md:gap-5 m-auto mb-12 md:mb-20">
        <div className="shadow rounded-2xl p-8">
          <h1 className="text-[#203686] font-bold mb-2 md:mb-3 text-lg md:text-2xl w-[]">
            {t("section2.h1")}
          </h1>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <p className="text-[#203686] mb-4 md:mb-6 font-semibold text-sm md:text-base">
                {t("section2.p")}
              </p>
              <a
                href="https://wa.me/74956378228"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block"
              >
                <img
                  src={watsappimage}
                  alt="Whatsapp"
                  className="w-full sm:w-auto"
                />
              </a>
            </div>
            <a href="tel:+74956378228" className="inline-block">
              <img
                src={phoneimage}
                alt="Phone"
                className="w-20 h-auto md:w-full"
              />
            </a>
          </div>
        </div>
        <div className="shadow rounded-2xl p-8">
          <h1 className="text-[#203686] font-bold mb-3 text-2xl w-[]">
            {t("section2.h11")}
          </h1>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[#203686] w-33 mb-20 font-semibold">
                {t("section2.p2")}
              </p>
              <img src={watsappimage} alt="" />
            </div>
            <img src={fishimage} alt="" />
          </div>
        </div>
        <div className="shadow rounded-2xl p-8">
          <h1 className="text-[#203686] font-bold mb-3 text-2xl w-[]">
            {t("section2.h3")}
          </h1>
          <p className="text-[#203686] mb-2 font-semibold">
            {t("section2.p3")}
          </p>
          <img src={carimage} alt="" />
        </div>
      </section>
      <section className="w-[80%] m-auto">
        <h1 className="text-[#203686] font-semibold mb-6 md:mb-10 text-3xl md:text-4xl lg:text-5xl w-full md:w-[80%]">
          {t("section3.h1")}
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-5 mb-8 md:mb-10 comp">
          <div className="shadow">
            <img className="w-full" src={fishimage2} alt="" />
            <h2 className="text-[#203686] px-2 md:px-3 py-2 text-base md:text-lg lg:text-[18px] font-semibold">
              {t("section3.h2")}
            </h2>
            <h3 className="text-[#203686] px-2 md:px-3 py-2 font-semibold text-sm md:text-base">
              {t("section3.h3")}
            </h3>
          </div>
          <div className="shadow">
            <img className="w-full" src={fishimage3} alt="" />
            <h2 className="text-[#203686] px-3 py-2 text-[18px] font-semibold">
              {t("section3.h4")}
            </h2>
            <h3 className="text-[#203686] px-3 py-2 font-semibold ">
              {t("section3.h5")}
            </h3>
          </div>
          <div className="shadow">
            <img className="w-full" src={fishimage4} alt="" />
            <h2 className="text-[#203686] w-[220px] px-3 py-2 text-[18px] font-semibold">
              {t("section3.h6")}
            </h2>
            <h3 className="text-[#203686] px-3 py-2 font-semibold ">
              {t("section3.h5")}
            </h3>
          </div>
          <div className="shadow">
            <img className="w-full" src={fishimage5} alt="" />
            <h2 className="text-[#203686] px-3 py-2 text-[18px] font-semibold">
              {t("section3.h7")}
            </h2>
            <h3 className="text-[#203686] px-3 py-2 font-semibold ">
              {t("section3.h8")}
            </h3>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-5 mb-8 md:mb-10">
          <div className="shadow">
            <img className="w-full" src={fishimage6} alt="" />
            <h2 className="text-[#203686] px-3 py-2 text-[18px] font-semibold">
              {t("section3.h9")}
            </h2>
            <h3 className="text-[#203686] px-3 py-2 font-semibold ">
              {t("section3.h5")}
            </h3>
          </div>
          <div className="shadow">
            <img className="w-full" src={fishimage7} alt="" />
            <h2 className="text-[#203686] px-3 py-2 text-[18px] font-semibold">
              {t("section3.h10")}
            </h2>
            <h3 className="text-[#203686] px-3 py-2 font-semibold ">
              {t("section3.h11")}
            </h3>
          </div>
          <div className="shadow">
            <img className="w-full" src={fishimage8} alt="" />
            <h2 className="text-[#203686] px-3 py-2 text-[18px] font-semibold">
              {t("section3.h12")}
            </h2>
            <h3 className="text-[#203686] px-3 py-2 font-semibold ">
              {t("section3.h13")}
            </h3>
          </div>
          <div className="shadow">
            <img className="w-full" src={fishimage9} alt="" />
            <h2 className="text-[#203686] px-3 py-2 text-[18px] font-semibold">
              {t("section3.h14")}
            </h2>
            <h3 className="text-[#203686] px-3 py-2 font-semibold ">
              {t("section3.h5")}
            </h3>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-5 mb-12 md:mb-20 comp">
          <div className="shadow">
            <img className="w-full" src={fishimage10} alt="" />
            <h2 className="text-[#203686] px-3 py-2 text-[18px] font-semibold">
              {t("section3.h15")}
            </h2>
            <h3 className="text-[#203686] px-3 py-2 font-semibold ">
              {t("section3.h5")}
            </h3>
          </div>
          <div className="shadow">
            <img className="w-full" src={fishimage11} alt="" />
            <h2 className="text-[#203686] px-3 py-2 text-[18px] font-semibold">
              {t("section3.h16")}
            </h2>
            <h3 className="text-[#203686] px-3 py-2 font-semibold ">
              {t("section3.h5")}
            </h3>
          </div>
          <div className="shadow">
            <img className="w-full" src={fishimage12} alt="" />
            <h2 className="text-[#203686] w-[220px] px-3 py-2 text-[18px] font-semibold">
              {t("section3.h17")}
            </h2>
            <h3 className="text-[#203686] px-3 py-2 font-semibold ">
              {t("section3.h5")}
            </h3>
          </div>
          <div className="shadow">
            <img className="w-full" src={fishimage13} alt="" />
            <h2 className="text-[#203686] px-3 py-2 text-[18px] font-semibold">
              {t("section3.h18")}
            </h2>
            <h3 className="text-[#203686] px-3 py-2 font-semibold ">
              {t("section3.h8")}
            </h3>
          </div>
        </div>
      </section>
      <section id="bg1" className="text-center py-8 md:py-12">
        <h1 className="w-[90%] sm:w-[95%] md:w-[921px] m-auto text-2xl md:text-3xl lg:text-4xl mb-6 md:mb-10 font-semibold">
          {t("background.h1")}
        </h1>
        <div className="p-6 md:p-10 mb-8 md:mb-10 w-[90%] sm:w-[85%] md:w-[80%] m-auto bg-[#F4F7FB] rounded-2xl md:rounded-3xl">
          <div className="flex flex-col md:flex-row items-start justify-between gap-6 md:gap-8">
            <div className="left w-full md:w-[90%] text-start">
              <div className="flex gap-4 mb-5 items-start">
                <img className="w-12 mt-2 h-12" src={image5} alt="" />
                <div className="">
                  <h1 className="text-[#203686] text-[14px] font-semibold mb-2">
                    {t("background.h2")}
                  </h1>
                  <select className="py-3 border border-[#DDE1E6] text-black px-4 w-full rounded-xl">
                    <option value="">Оптовик</option>
                    <option value="">Оптовик</option>
                    <option value="">Оптовик</option>
                  </select>
                </div>
              </div>
              <div className="flex gap-4 text-start mb-5 items-start">
                <img className="w-12 mt-2 h-12" src={image6} alt="" />
                <div className="">
                  <h1 className="text-[#70798E] text-[14px] font-semibold mb-2">
                    {t("background.h3")}
                  </h1>
                  <select className="py-3 border border-[#DDE1E6] text-[#70798E] px-4 w-full rounded-xl">
                    <option value="">Доставка по МСК или МО</option>
                    <option value="">Доставка по МСК или МО</option>
                    <option value="">Доставка по МСК или МО</option>
                  </select>
                </div>
              </div>
              <div className="flex gap-4 text-start mb-3 items-start">
                <img className="w-12 mt-2 h-12" src={image7} alt="" />
                <div className="">
                  <h1 className="text-[#70798E] text-[14px] font-semibold mb-2">
                    {t("background.h4")}
                  </h1>
                  <select className="py-3 border border-[#DDE1E6] text-[#70798E] px-4 w-full rounded-xl">
                    <option value="">от 10 000 ₽ до 25 000 ₽ </option>
                    <option value="">от 10 000 ₽ до 25 000 ₽ </option>
                    <option value="">от 10 000 ₽ до 25 000 ₽ </option>
                  </select>
                </div>
              </div>
            </div>
            <div className="right w-full md:w-[90%] text-start mt-6 md:mt-0">
              <h1 className="text-[#203686] text-2xl font-bold mb-3 ">
                {t("background.h5")}
              </h1>
              <input
                className="border w-full md:w-[85%] border-[#DDE1E6] text-[#70798E] py-2 md:py-3 px-3 md:px-4 rounded-lg md:rounded-xl outline-none text-sm md:text-base"
                type="text"
                placeholder={t("background.h6")}
              />{" "}
              <br /> <br />
              <input
                className="border w-full md:w-[85%] border-[#DDE1E6] text-[#70798E] py-2 md:py-3 px-3 md:px-4 rounded-lg md:rounded-xl outline-none text-sm md:text-base"
                placeholder="Email"
              />{" "}
              <br /> <br />
              <input
                className="border w-full md:w-[85%] border-[#DDE1E6] text-[#70798E] py-2 md:py-3 px-3 md:px-4 rounded-lg md:rounded-xl outline-none text-sm md:text-base"
                placeholder={t("background.h7")}
              />{" "}
              <br /> <br />
              <div className="flex items-start gap-2 md:gap-3 mt-3 md:mt-4">
                <input className="mt-1 w-4 h-4 flex-shrink-0" type="checkbox" />
                <p className="text-[#70798E] w-full md:w-[479px] font-semibold text-xs md:text-sm">
                  {t("background.h8")}
                </p>
              </div>
              <Button className="mt-6 md:mt-8 w-full md:w-[85%] text-sm md:text-base">
                {t("background.h9")}
              </Button>
            </div>
          </div>
        </div>
      </section>
      <section className="w-[80%] m-auto">
        <h1 className="w-full md:w-150 m-auto text-[#203686] text-2xl md:text-3xl lg:text-4xl mb-8 md:mb-10 font-bold">
          {t("section4.h1")}
        </h1>
        <Comp1 />
      </section>
      <section className="w-[90%] sm:w-[85%] md:w-[80%] mb-12 md:mb-18 m-auto">
        <h1 className="text-[#203686] mb-8 md:mb-15 text-3xl md:text-4xl lg:text-5xl font-bold">
          {t("section4.h2")}
        </h1>
        <div className="flex md:flex-row items-start md:items-center mb-8 md:mb-13 justify-between gap-4 md:gap-0">
          <h3 className="text-[#203686] font-semibold w-[40%]">
            {t("section4.h3")}
          </h3>
          <h3 className="text-[#203686] font-semibold w-[40%]">
            {t("section4.h4")}
          </h3>
        </div>
        <img className="mb-5 w-full" src={image8} alt="" />
        <div className="flex mb-10 items-center justify-between">
          <h3 className="text-[#203686] font-bold md:text-xl w-[20%]">
            {t("section4.h5")}
          </h3>
          <h3 className="text-[#203686] font-bold md:text-xl w-[20%]">
            {t("section4.h6")}
          </h3>
          <h3 className="text-[#203686] font-bold md:text-xl w-[20%]">
            {t("section4.h7")}
          </h3>
        </div>
        <img
          className="md:ml-45 shadow-2xl rounded-2xl"
          src={carimage2}
          alt=""
        />
      </section>
      <section className="w-[90%] sm:w-[85%] md:w-[80%] rounded-2xl md:rounded-4xl shadow-lg md:shadow-2xl p-6 md:p-10 m-auto mb-12 md:mb-20">
        <div className="md:flex items-center justify-between">
          <div className="">
            <h1 className="text-[#203686] w-full md:w-[352px] font-bold mb-3 md:mb-5 text-2xl md:text-3xl lg:text-5xl">
              {t("section5.h1")}
            </h1>
            <p className="text-[#203686] font-semibold mb-8 md:mb-32 w-full md:w-[413px] text-sm md:text-base">
              {t("section5.p")}
            </p>
            <Button type="primary" className="w-full md:w-auto">
              Заказать звонок
            </Button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-10 mt-6 md:mt-0">
            <div className="text-center">
              <img
                className="w-16 h-16 md:w-20 md:h-20 lg:w-28 lg:h-28 mx-auto"
                src={image9}
                alt=""
              />
              <p className="text-[#203686] font-bold mt-2 text-xs md:text-sm">
                Инна
              </p>
            </div>
            <div className="text-center">
              <img
                className="w-16 h-16 md:w-20 md:h-20 lg:w-28 lg:h-28 mx-auto"
                src={image10}
                alt=""
              />
              <p className="text-[#203686] font-bold mt-2 text-xs md:text-sm">
                Елена
              </p>
            </div>
            <div className="text-center">
              <img
                className="w-16 h-16 md:w-20 md:h-20 lg:w-28 lg:h-28 mx-auto"
                src={image11}
                alt=""
              />
              <p className="text-[#203686] font-bold mt-2 text-xs md:text-sm">
                Ирина
              </p>
            </div>
            <div className="text-center">
              <img
                className="w-16 h-16 md:w-20 md:h-20 lg:w-28 lg:h-28 mx-auto"
                src={image12}
                alt=""
              />
              <p className="text-[#203686] font-bold mt-2 text-xs md:text-sm">
                Александр
              </p>
            </div>
            <div className="text-center">
              <img
                className="w-16 h-16 md:w-20 md:h-20 lg:w-28 lg:h-28 mx-auto"
                src={image13}
                alt=""
              />
              <p className="text-[#203686] font-bold mt-2 text-xs md:text-sm">
                Валерий
              </p>
            </div>
            <div className="text-center">
              <img
                className="w-16 h-16 md:w-20 md:h-20 lg:w-28 lg:h-28 mx-auto"
                src={image14}
                alt=""
              />
              <p className="text-[#203686] font-bold mt-2 text-xs md:text-sm">
                Александр
              </p>
            </div>
            <div className="text-center">
              <img
                className="w-16 h-16 md:w-20 md:h-20 lg:w-28 lg:h-28 mx-auto"
                src={image15}
                alt=""
              />
              <p className="text-[#203686] font-bold mt-2 text-xs md:text-sm">
                Ольга
              </p>
            </div>
            <div className="text-center">
              <img
                className="w-16 h-16 md:w-20 md:h-20 lg:w-28 lg:h-28 mx-auto"
                src={image16}
                alt=""
              />
              <p className="text-[#203686] font-bold mt-2 text-xs md:text-sm">
                Мария
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="w-[80%] m-auto mb-20">
        <h1 className="text-[#203686] font-bold mb-8 md:mb-10 text-2xl md:text-3xl lg:text-5xl w-full md:w-180">
          {t("section5.h2")}
        </h1>
        <div className="mb-8 md:mb-10">
          <div className="md:flex py-3 items-center justify-between border-b border-b-[#20368633]">
            <p className="text-[#70798E] font-bold text-xs md:text-sm">01</p>
            <p className="text-[#203686] font-bold text-sm md:text-base lg:text-[18px]">
              {t("section5.p3")}
            </p>
            <p className="text-[#203686] w-[351px] font-semibold">
              {t("section5.p4")}
            </p>
          </div>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between py-2 md:py-3 gap-2 md:gap-0 border-b border-b-[#20368633]">
            <p className="text-[#70798E] font-bold text-xs md:text-sm">02</p>
            <p className="text-[#203686] font-bold text-sm md:text-base lg:text-[18px]">
              {t("section5.p5")}
            </p>
            <p className="text-[#203686] w-full md:w-[351px] font-semibold text-xs md:text-sm">
              {t("section5.p6")}
            </p>
          </div>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between py-2 md:py-3 gap-2 md:gap-0 border-b border-b-[#20368633]">
            <p className="text-[#70798E] font-bold text-xs md:text-sm">03</p>
            <p className="text-[#203686] font-bold text-sm md:text-base lg:text-[18px]">
              {t("section5.p7")}
            </p>
            <p className="text-[#203686] w-full md:w-[351px] font-semibold text-xs md:text-sm">
              {t("section5.p8")}
            </p>
          </div>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between py-2 md:py-3 gap-2 md:gap-0 border-b border-b-[#20368633]">
            <p className="text-[#70798E] font-bold text-xs md:text-sm">04</p>
            <p className="text-[#203686] font-bold text-sm md:text-base lg:text-[18px]">
              {t("section5.p9")}
            </p>
            <p className="text-[#203686] w-full md:w-[351px] font-semibold text-xs md:text-sm">
              {t("section5.p10")}
            </p>
          </div>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between py-2 md:py-3 gap-2 md:gap-0 border-b border-b-[#20368633]">
            <p className="text-[#70798E] font-bold text-xs md:text-sm">05</p>
            <p className="text-[#203686] font-bold text-sm md:text-base lg:text-[18px]">
              {t("section5.p11")}
            </p>
            <p className="text-[#203686] w-full md:w-[351px] font-semibold text-xs md:text-sm">
              {t("section5.p12")}
            </p>
          </div>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between py-2 md:py-3 gap-2 md:gap-0 border-b border-b-[#20368633]">
            <p className="text-[#70798E] font-bold text-xs md:text-sm">06</p>
            <p className="text-[#203686] font-bold text-sm md:text-base lg:text-[18px]">
              {t("section5.p13")}
            </p>
            <p className="text-[#203686] w-full md:w-[351px] font-semibold text-xs md:text-sm">
              {t("section5.p14")}
            </p>
          </div>
        </div>
      </section>
      <section className="w-[90%] sm:w-[85%] md:w-[82%] mb-12 md:mb-20 m-auto">
        <h1 className="text-[#203686] font-bold mb-6 md:mb-10 text-2xl md:text-3xl lg:text-5xl w-full md:w-[680px]">
          {t("section6.h1")}
        </h1>
        <div className="grid md:grid-cols-2 gap-10 md:gap-5">
          <div className="shadow rounded-3xl p-5">
            <p className="text-[#203686] font-semibold mb-3">01</p>
            <h2 className="text-[#203686] w-[286px] font-bold mb-15 text-2xl">
              {t("section6.h2")}
            </h2>
            <p className="text-[#70798E] font-semibold w-[344px]">
              {t("section6.h3")}
            </p>
          </div>
          <div className="md:flex items-center gap-5">
            <div className="shadow rounded-3xl md:w-[55%] px-5 py-5">
              <p className="text-[#203686] font-semibold mb-3">02</p>
              <h2 className="text-[#203686] w-[286px] font-bold mb-31 text-2xl">
                {t("section6.h4")}
              </h2>
              <p className="text-[#70798E] font-semibold w-[344px]">
                {t("section6.h5")}
              </p>
            </div>
            <div className="shadow rounded-3xl md:w-[55%] px-5 py-5">
              <p className="text-[#203686] font-semibold mb-3">03</p>
              <h2 className="text-[#203686] w-[286px] font-bold mb-31 text-2xl">
                2000 м2
              </h2>
              <p className="text-[#70798E] font-semibold w-[344px]">
                {t("section6.h6")}
              </p>
            </div>
          </div>
          <div className="shadow rounded-3xl p-5">
            <p className="text-[#203686] font-semibold mb-3">04</p>
            <h2 className="text-[#203686] w-[286px] font-bold mb-15 text-2xl">
              {t("section6.h7")}
            </h2>
            <p className="text-[#70798E] font-semibold w-[344px]">
              {t("section6.h8")}
            </p>
          </div>
          <div className="shadow rounded-3xl p-5">
            <p className="text-[#203686] font-semibold mb-3">05</p>
            <h2 className="text-[#203686] w-[286px] font-bold mb-15 text-2xl">
              {t("section6.h9")}
            </h2>
            <p className="text-[#70798E] font-semibold w-[344px]">
              {t("section6.h10")}
            </p>
          </div>
          <div className="md:flex items-center gap-5">
            <div className="shadow rounded-3xl md:w-[55%] px-5 py-5">
              <p className="text-[#203686] font-semibold mb-3">06</p>
              <h2 className="text-[#203686] w-[286px] font-bold mb-31 text-2xl">
                {t("section6.h11")}
              </h2>
              <p className="text-[#70798E] font-semibold w-[344px]">
                {t("section6.h12")}
              </p>
            </div>
            <div className="shadow rounded-3xl md:w-[55%] px-5 py-5">
              <p className="text-[#203686] font-semibold mb-3">07</p>
              <h2 className="text-[#203686] w-[286px] font-bold mb-31 text-2xl">
                {" "}
                {t("section6.h13")}
              </h2>
              <p className="text-[#70798E] font-semibold w-[344px]">
                {t("section6.h14")}
              </p>
            </div>
          </div>
          <div className="shadow md:ml-22 rounded-3xl p-5">
            <p className="text-[#203686] font-semibold mb-3">08</p>
            <h2 className="text-[#203686] w-[286px] font-bold mb-15 text-2xl">
              {t("section6.h15")}
            </h2>
            <p className="text-[#70798E] font-semibold w-[344px]">
              {t("section6.h16")}
            </p>
          </div>
        </div>
      </section>
      <Comp2 />
      <section className="w-[80%] m-auto mb-20">
        <h1 className="text-[#203686] font-bold mb-3 md:mb-5 text-2xl md:text-3xl lg:text-5xl">
          {t("section6.h19")}
        </h1>
        <div className="flex flex-col sm:flex-row items-start sm:items-center mb-8 md:mb-10 gap-4 sm:gap-8 md:gap-10">
          <p className="text-[#203686] font-semibold text-xs md:text-sm">
            {t("section6.h20")}
          </p>
          <p className="text-[#203686] font-semibold text-xs md:text-sm">
            {t("section6.h21")}
          </p>
        </div>
        <Comp3 />
      </section>
      <section className="w-[80%] m-auto mb-20">
        <Camp4 />
      </section>
      <section className="w-[80%] m-auto mb-20">
        <Comp4 />
      </section>
      <section className="w-[80%] m-auto mb-20">
        <Comp5 />
      </section>
      <section className="w-[80%] m-auto mb-20">
        <Comp6 />
      </section>
      <section className="w-[80%] m-auto mb-20">
        <h1 className="text-[#203686] font-bold text-5xl mb-10 ">
          {t("section7.h11")}
        </h1>
        <div className="md:flex border-t-3 border-t-[#20368633] py-4 items-start justify-between ">
          <h1 className="text-[#203686] font-bold text-xl">
            {t("section7.h12")}
          </h1>
          <div>
            <h2 className="text-[#203686] mb-2 font-semibold">
              {t("section7.h13")}
            </h2>
            <h2 className="text-[#70798E] mb-2 font-semibold">
              {t("section7.h14")}
            </h2>
            <h2 className="text-[#70798E] mb-2 font-semibold">
              {t("section7.h15")}
            </h2>
          </div>
          <img src={images8} alt="" />
        </div>
        <div className="md:flex border-t-3 border-t-[#20368633] py-4 items-start justify-between ">
          <h1 className="text-[#203686] font-bold text-xl">
            {t("section7.h16")}
          </h1>
          <div>
            <h2 className="text-[#203686] mb-2 font-semibold">
              {t("section7.h13")}
            </h2>
            <h2 className="text-[#70798E] mb-2 font-semibold">
              {t("section7.h14")}
            </h2>
            <h2 className="text-[#70798E] mb-2 font-semibold">
              {t("section7.h15")}
            </h2>
          </div>
          <img src={images9} alt="" />
        </div>
        <div className="md:flex border-b-2 border-b-[#20368633] border-t-3 border-t-[#20368633] py-4 items-start justify-between ">
          <h1 className="text-[#203686] font-bold text-xl">
            {t("section7.h16")}
          </h1>
          <div>
            <h2 className="text-[#203686] mb-2 font-semibold">
              {t("section7.h13")}
            </h2>
            <h2 className="text-[#70798E] w-80 mb-2 font-semibold">
              {t("section7.h17")}
            </h2>
            <h2 className="text-[#70798E] mb-2 font-semibold">
              {t("section7.h15")}
            </h2>
          </div>
          <img src={images10} alt="" />
        </div>
      </section>
    </div>
  );
};

export default Home;
