import React from "react";

import image2 from "../assets/Frame 1618868410.png";
import image3 from "../assets/Long Button Desktop.png";
import { useTranslation } from "react-i18next";

const ComplastInfoFish = () => {
  const { t, i18n } = useTranslation();

  const TranslateClick = (lang) => {
    i18n.changeLanguage(lang);
  };
  return (
    <div>
      <div className="grid mt-15 md:grid-cols-3 gap-5">
        <div className="shadow-2xl w-full rounded-xl">
          <img className="mb-2.5 w-full" src={image2} alt="" />
          <div className="p-8">
            <p className="text-[#70798E] font-bold mb-2">
              {t("section17.h14")}
            </p>
            <h1 className="text-xl font-bold mb-2">{t("section17.h15")}</h1>
            <div className="flex items-center justify-between">
              <div className="">
                <p className="text-[#70798E] mb-1 ">Дата выработки: </p>
                <p>15.11.2023 г.</p>
              </div>
              <div className="">
                <p className="text-[#70798E] mb-1 ">Срок годности: </p>
                <p>02.03.2024 г.</p>
              </div>
            </div>
            <button className="border-2 mb-4 py-2.5 rounded-xl w-full mt-3">
              - 10 кг +
            </button>
            <div className="flex items-center justify-between">
              <div className="">
                <h1 className="text-2xl font-bold">325.00 ₽ / кг </h1>
                <p className="text-[#70798E]">1130.30 ₽ / кг </p>
              </div>
              <img className="w-13 h-13" src={image3} alt="" />
            </div>
          </div>
        </div>
        <div className="shadow-2xl w-full rounded-xl">
          <img className="mb-2.5 w-full" src={image2} alt="" />
          <div className="p-8">
            <p className="text-[#70798E] font-bold mb-2">
              {t("section17.h14")}
            </p>
            <h1 className="text-xl font-bold mb-2">{t("section17.h15")}</h1>
            <div className="flex items-center justify-between">
              <div className="">
                <p className="text-[#70798E] mb-1 ">Дата выработки: </p>
                <p>15.11.2023 г.</p>
              </div>
              <div className="">
                <p className="text-[#70798E] mb-1 ">Срок годности: </p>
                <p>02.03.2024 г.</p>
              </div>
            </div>
            <button className="border-2 mb-4 py-2.5 rounded-xl w-full mt-3">
              - 10 кг +
            </button>
            <div className="flex items-center justify-between">
              <div className="">
                <h1 className="text-2xl font-bold">325.00 ₽ / кг </h1>
                <p className="text-[#70798E]">1130.30 ₽ / кг </p>
              </div>
              <img className="w-13 h-13" src={image3} alt="" />
            </div>
          </div>
        </div>
        <div className="shadow-2xl w-full rounded-xl">
          <img className="mb-2.5 w-full" src={image2} alt="" />
          <div className="p-8">
            <p className="text-[#70798E] font-bold mb-2">
              {t("section17.h14")}
            </p>
            <h1 className="text-xl font-bold mb-2">{t("section17.h15")}</h1>
            <div className="flex items-center justify-between">
              <div className="">
                <p className="text-[#70798E] mb-1 ">Дата выработки: </p>
                <p>15.11.2023 г.</p>
              </div>
              <div className="">
                <p className="text-[#70798E] mb-1 ">Срок годности: </p>
                <p>02.03.2024 г.</p>
              </div>
            </div>
            <button className="border-2 mb-4 py-2.5 rounded-xl w-full mt-3">
              - 10 кг +
            </button>
            <div className="flex items-center justify-between">
              <div className="">
                <h1 className="text-2xl font-bold">325.00 ₽ / кг </h1>
                <p className="text-[#70798E]">1130.30 ₽ / кг </p>
              </div>
              <img className="w-13 h-13" src={image3} alt="" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComplastInfoFish;
