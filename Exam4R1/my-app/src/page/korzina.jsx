import React from "react";
import book from "../assets/Icon.png";
import { useTranslation } from "react-i18next";

const Korzina = () => {
  const { t, i18n } = useTranslation();
  function TranslateClick(lang) {
    i18n.changeLanguage(lang);
  }
  return (
    <div className="text-center  my-20">
      <img className="md:ml-180 ml-32" src={book} alt="" />
      <h1 className="text-[#203686] font-bold mb-3">{t("u.h1")}</h1>
      <h2 className="text-[#70798E] font-semibold mb-1">
        {t("u.h2")}
      </h2>
      <p className="text-[#70798E] w-90 m-auto font-semibold mb-8">
        {t("u.h3")}
      </p>
      <button className="bg-[#FFED32] font-bold text-[#203686] px-4.5 py-3 rounded-lg">
        {t("u.h4")}
      </button>
    </div>
  );
};

export default Korzina;
