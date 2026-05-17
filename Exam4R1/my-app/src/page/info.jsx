import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import axios from "axios";
import { useTranslation } from "react-i18next";

import image40 from "../assets/image copy 40.png";
import Comp2 from "@/components/comp2";
import ComplastInfoFish from "@/components/complastInfoFish";

let url = "http://37.27.29.18:8001/api/to-dos";
let urlImage = "http://37.27.29.18:8001/images";

const InfoPage = () => {
  const { t, i18n } = useTranslation();

  const TranslateClick = (lang) => {
    i18n.changeLanguage(lang);
  };

  let [usersInfo, setUsersInfo] = useState({});
  let { id } = useParams();
  async function getById() {
    try {
      let { data } = await axios.get(`${url}/${id}`);
      setUsersInfo(data.data);
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    getById();
  }, []);

  return (
    <>
      <div className="w-[90%] mb-10 m-auto">
        <div className="">
          <p className="text-[#9A9CA5] mt-20 mb-10 font-bold ">
            Главная / Каталог / Треска тихоокеанская стейк (хвостовая часть) 1/8
            Экор
          </p>
          <div className="md:flex items-start justify-between">
            <div className="md:mb-auto mb-20">
              {usersInfo?.images?.slice(0, 1).map((img) => {
                return (
                  <img
                    className="w-110 h-110 mb-10"
                    src={`${urlImage}/${img.imageName}`}
                    alt=""
                  />
                );
              })}
              <img className="w-110" src={image40} alt="" />
            </div>
            <div className="md:mb-auto mb-20">
              <h1 className="text-[#203686] mb-5 text-3xl font-bold">
                {usersInfo?.name}
              </h1>
              <h1 className="text-gray-600 mb-5 text-xl font-bold">
                {usersInfo?.description}
              </h1>
              <button className="border-2 border-[#203686] text-[#203686] mb-2 py-2 px-4 rounded-xl">
                {t("section17.h2")}
              </button>
              <div className="flex gap-2 mb-5 items-center">
                <button className="border-2 border-[#203686] text-[#203686] mb-2 py-2 px-4 rounded-xl">
                  {t("section17.h3")}
                </button>
                <button className="border-2 border-[#203686] text-[#203686] mb-2 py-2 px-4 rounded-xl">
                  {t("section17.h4")}
                </button>
              </div>
              <h2 className="text-[#203686] text-xl font-bold mb-2.5 ">
                {t("section17.h5")}
              </h2>
              <button className="border-2 w-36 mb-5 border-[#203686] text-[#203686] py-2 px-4 rounded-xl">
                + 1 кг -
              </button>
              <h2 className="text-[#203686] text-xl font-bold mb-2.5 ">
                {t("section17.h6")}
              </h2>
              <div className="flex text-[#203686] mt-5 items-center justify-between">
                <h2>{t("section17.h7")}</h2>
                <p>20.10.2023 г.</p>
              </div>
              <div className="flex text-[#203686] mt-5 items-center justify-between">
                <h2>{t("section17.h8")}</h2>
                <p>20.10.2024 г. </p>
              </div>
              <div className="flex text-[#203686] mt-5 items-center justify-between">
                <h2>{t("section17.h9")}</h2>
                <p>20.10.2024 </p>
              </div>
              <div className="flex text-[#203686] mt-5 items-center justify-between">
                <h2>{t("section17.h10")}</h2>
                <p>штучная.</p>
              </div>
              <div className="flex text-[#203686] mt-5 items-center justify-between">
                <h2>{t("section17.h10")}</h2>
                <p>штучная.</p>
              </div>
              <div className="flex text-[#203686] mt-5 items-center justify-between">
                <h2>{t("section17.h10")}</h2>
                <p>штучная.</p>
              </div>
              <div className="flex text-[#203686] mt-5 items-center justify-between">
                <h2>{t("section17.h10")}</h2>
                <p>штучная.</p>
              </div>
              <div className="flex text-[#203686] mt-5 items-center justify-between">
                <h2>{t("section17.h10")}</h2>
                <p>штучная.</p>
              </div>
            </div>
            <div className="md:mb-auto mb-20 shadow-2xl text-[#203686] rounded-2xl p-6 font-sans">
              <div className="text-3xl font-bold mb-2">138.18 ₽</div>
              <div className="flex items-center justify-between">
                <p className="text-sm mb-5 text-[#203686]">Цена, ₽ / кг</p>
                <p className="mb-6 text-[#203686]">138.18</p>
              </div>

              <button className="w-full bg-[#FFED32] text-[#203686] py-3 px-4 rounded-lg mb-8">
                В корзину
              </button>

              <h1 className="text-lg font-semibold mb-3">Доставка</h1>
              <div className="mb-5">
                <div className="flex items-center gap-5 mb-2">
                  <span className="w-16">Сегодня</span>
                  <span className="text-gray-600">15.00 – 23.00</span>
                </div>
                <div className="flex items-center gap-5 mb-2">
                  <span className="w-16">Завтра</span>
                  <span className="text-gray-600">15.00 – 23.00</span>
                </div>
              </div>

              {/* Наличие */}
              <div className="text-lg font-semibold mb-3">Наличие</div>

              <div>
                <div className="flex items-start mb-3">
                  <span className="mr-2">✅</span>
                  <div>
                    <div>На складах в Москве</div>
                    <div className="text-gray-600">Много</div>
                  </div>
                </div>
                <div className="flex items-start">
                  <span className="mr-2">✅</span>
                  <div>
                    <div>На складе в Санкт-Петербурге</div>
                    <div className="text-gray-600">Мало</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <section className="w-[90%] text-[#203686] font-bold m-auto mb-10">
        <h1 className="text-4xl mb-4">{t("section17.h11")}</h1>
        <h1 className="">{t("section17.h12")}</h1>
      </section>
      <Comp2 />
      <section className="w-[90%] text-[#203686] font-bold m-auto mb-20">
        <h1 className="text-5xl mb-10">{t("section17.h13")}</h1>
        <ComplastInfoFish />
      </section>
    </>
  );
};

export default InfoPage;
