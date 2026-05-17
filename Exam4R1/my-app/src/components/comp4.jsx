import React from "react";

import image3 from "../assets/image copy 31.png";
import image4 from "../assets/image copy 32.png";
import image5 from "../assets/image copy 33.png";

import { useTranslation } from "react-i18next";

const Comp4 = () => {
  const { t, i18n } = useTranslation();
  function TranslateClick(lang) {
    i18n.changeLanguage(lang);
  }
  return (
    <div>
      <h1 className="text-[#203686] font-bold text-3xl md:text-5xl mb-8">
        {t("section6.h28")}
      </h1>
      <div className="flex items-center mb-10 gap-7 md:gap-45">
        <p className="text-[#203686] md:text-2xl font-semibold">
          {t("section6.h29")}
        </p>
        <p className="text-[#203686] md:text-2xl font-semibold">
          {t("section6.h30")}
        </p>
      </div>
      <div className="grid md:grid-cols-3 gap-5">
        <div className="">
          <img className="w-full" src={image3} alt="" />
          <p className="text-[#203686] font-bold text-xl mt-3">
            {t("section6.h31")}
          </p>
        </div>
        <div className="">
          <img className="w-full" src={image4} alt="" />
          <p className="text-[#203686] font-bold text-xl mt-3">
            {t("section6.h32")}
          </p>
        </div>
        <div className="">
          <img className="w-full" src={image5} alt="" />
          <p className="text-[#203686] font-bold text-xl mt-3">
            {t("section6.h33")}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Comp4;
