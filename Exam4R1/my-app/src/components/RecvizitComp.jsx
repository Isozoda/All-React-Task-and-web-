import React from "react";
import { useTranslation } from "react-i18next";

const RecvizitComp = () => {
  const { t, i18n } = useTranslation();
  function TranslateClick(lang) {
    i18n.changeLanguage(lang);
  }
  return (
    <div>
      <section className="md:w-[80%] md:block hidden m-auto mb-20">
        <h1 className="text-[#203686] font-bold md:text-5xl text-2xl mb-10">
          {t("section8.h2")}
        </h1>
        <div className="flex border-t-2 border-t-[#20368633] py-3 px-2 items-center justify-between">
          <p className="text-[#70798E] font-semibold text-xs ">01</p>
          <h3 className="text-[#203686] font-extrabold text-[18px] ">
            {t("section8.h3")}
          </h3>
          <h4 className="text-[#203686] font-semibold text-[18px]">
            {t("section8.h4")}
          </h4>
        </div>
        <div className="flex border-t-2 border-t-[#20368633] py-3 px-2 items-center justify-between">
          <p className="text-[#70798E] font-semibold text-xs ">02</p>
          <h3 className="text-[#203686] font-extrabold text-[18px] ">
            {t("section8.h5")}
          </h3>
          <h4 className="text-[#203686] font-semibold text-[18px]">
            7718741865
          </h4>
        </div>
        <div className="flex border-t-2 border-t-[#20368633] py-3 px-2 items-center justify-between">
          <p className="text-[#70798E] font-semibold text-xs ">03</p>
          <h3 className="text-[#203686] font-extrabold text-[18px] ">КПП </h3>
          <h4 className="text-[#203686] font-semibold text-[18px]">
            772201001
          </h4>
        </div>
        <div className="flex border-t-2 border-t-[#20368633] py-3 px-2 items-center justify-between">
          <p className="text-[#70798E] font-semibold text-xs ">04</p>
          <h3 className="text-[#203686] font-extrabold text-[18px] ">
            {t("section8.h6")}
          </h3>
          <h4 className="text-[#203686] font-semibold text-[18px]">
            {t("section8.h7")}
          </h4>
        </div>
        <div className="flex border-t-2 border-t-[#20368633] py-3 px-2 items-center justify-between">
          <p className="text-[#70798E] font-semibold text-xs ">05</p>
          <h3 className="text-[#203686] font-extrabold text-[18px] ">БИК </h3>
          <h4 className="text-[#203686] font-semibold text-[18px]">
            044525411
          </h4>
        </div>
        <div className="flex border-t-2 border-t-[#20368633] py-3 px-2 items-center justify-between">
          <p className="text-[#70798E] font-semibold text-xs ">06</p>
          <h3 className="text-[#203686] font-extrabold text-[18px] ">р/с </h3>
          <h4 className="text-[#203686] font-semibold text-[18px]">
            40702810000000134655
          </h4>
        </div>
        <div className="flex border-t-2 border-b-2 border-b-[#20368633] border-t-[#20368633] py-3 px-2 items-center justify-between">
          <p className="text-[#70798E] font-semibold text-xs ">07</p>
          <h3 className="text-[#203686] font-extrabold text-[18px] ">к/с </h3>
          <h4 className="text-[#203686] font-semibold text-[18px]">
            30101810145250000411
          </h4>
        </div>
      </section>
    </div>
  );
};

export default RecvizitComp;
