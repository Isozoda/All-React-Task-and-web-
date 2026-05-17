import React from "react";
import { useTranslation } from "react-i18next";

import image15 from "../assets/image copy 34.png"

const Comp5 = () => {
  const { t, i18n } = useTranslation();
  function TranslateClick(lang) {
    i18n.changeLanguage(lang);
  }
  return (
    <div>
      <h1 className="text-[#203686] font-bold mb-5 text-3xl md:text-5xl">
        {t("section7.h1")}
      </h1>
      <h1 className="text-[#203686] font-semibold mb-5 w-100">
        {t("section7.h2")}
      </h1>
      <div className="p-6">
        <div className="bg-white md:w-auto w-full rounded-2xl shadow-lg p-8 flex flex-col md:flex-row gap-8">
          <div className="flex-1">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Экор</h2>

            <div className="flex items-center gap-4 mb-4">
              <span className="text-6xl font-bold text-[#203686]">4,7</span>
              <div className="mt-8">
                <p className="text-yellow-400 text-xl">★★★★★</p>
                <p className="text-gray-500 mb-6">77 отзывов / 169 оценок</p>
              </div>
            </div>
            <button className="bg-yellow-400 hover:bg-yellow-500 px-6 py-3 rounded-xl font-medium text-gray-900 shadow-md">
              Оставить отзыв
            </button>
          </div>

          <div className="flex-1">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-xl">
                <img src={image15} alt="" />
              </div>

              <div>
                <p className="font-semibold text-gray-800">Artem Chugarov</p>
                <p className="text-gray-500 text-sm">17 июля</p>
              </div>
            </div>

            <div className="text-yellow-400 mb-3">★★★★★</div>

            <p className="text-[#203686] font-bold">
              {t("section7.h3")}
            </p>

            <button className="mt-3 text-[#203686] font-bold text-sm">
              {t("section7.h4")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Comp5;
