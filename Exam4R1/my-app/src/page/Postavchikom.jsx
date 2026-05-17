import React from "react";
import { useTranslation } from "react-i18next";
import Comp6 from "./../components/comp6";

const Postavchikom = () => {
  const { t, i18n } = useTranslation();
  function TranslateClick(lang) {
    i18n.changeLanguage(lang);
  }
  return (
    <div>
      <h1 className="text-[#203686] w-[90%] md:w-[80%] m-auto mt-10 mb-10 font-bold text-2xl md:text-5xl">
        {t("postavchikom.h1")}
      </h1>
      <p className="text-[#70798E] font-bold mb-20 text-xl w-[90%] m-auto md:w-[60%] md:ml-40">
        {t("postavchikom.h2")}
      </p>
      <h1 className="text-[#203686] w-[90%] md:w-[80%] m-auto mb-10 font-bold text-2xl md:text-5xl">
        {t("postavchikom.h3")}
      </h1>
      <div className="md:flex w-[90%] md:w-[80%] py-4 border-t border-t-[#20368633] m-auto items-start justify-between">
        <p className="text-[#70798E] font-bold">01</p>
        <h2 className="text-[#203686] font-bold text-[18px]">
          {t("postavchikom.h4")}
        </h2>
        <p className="text-[#70798E] font-semibold text-[14px] md:w-96">
          {t("postavchikom.h5")}
        </p>
      </div>
      <div className="md:flex w-[90%] md:w-[80%] py-4 border-t border-t-[#20368633] m-auto items-start justify-between">
        <p className="text-[#70798E] font-bold">02</p>
        <h2 className="text-[#203686] font-bold text-[18px]">
          {t("postavchikom.h6")}
        </h2>
        <p className="text-[#70798E] font-semibold text-[14px] md:w-96">
          {t("postavchikom.h7")}
        </p>
      </div>
      <div className="md:flex w-[90%] md:w-[80%] py-4 border-t border-t-[#20368633] m-auto items-start justify-between">
        <p className="text-[#70798E] font-bold">03</p>
        <h2 className="text-[#203686] font-bold text-[18px]">
          {t("postavchikom.h8")}
        </h2>
        <p className="text-[#70798E] font-semibold text-[14px] md:w-96">
          {t("postavchikom.h9")}
        </p>
      </div>
      <div className="md:flex w-[90%] md:w-[80%] py-4 border-b-2 mb-20 border-b-[#20368633] border-t border-t-[#20368633] m-auto items-start justify-between">
        <p className="text-[#70798E] font-bold">04</p>
        <h2 className="text-[#203686] font-bold text-[18px]">
          {t("postavchikom.h10")}
        </h2>
        <p className="text-[#70798E] font-semibold text-[14px] md:w-96">
          {t("postavchikom.h11")}
        </p>
      </div>
      <section className="w-[90%] md:w-[80%] m-auto mb-20">
        <Comp6 />
      </section>
    </div>
  );
};

export default Postavchikom;
