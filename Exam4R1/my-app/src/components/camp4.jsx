import React from "react";
import imageBack from "../assets/image copy 30.png";
import { useTranslation } from "react-i18next";

const Camp4 = () => {
  const { t, i18n } = useTranslation();
  function TranslateClick(lang) {
    i18n.changeLanguage(lang);
  }
  return (
    <div>
      <h1 className="text-[#203686] font-bold mb-10 md:text-5xl md:w-[750px]">
        {t("section6.h26")}
      </h1>
      <img src={imageBack} alt="" />
      <p className="mt-5 text-[#203686] md:text-xl font-semibold">{t("section6.h27")}</p>
    </div>
  );
};

export default Camp4;
