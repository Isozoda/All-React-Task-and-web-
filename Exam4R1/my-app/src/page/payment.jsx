import React from "react";
import { useTranslation } from "react-i18next";
import Comp2 from "../components/comp2";
import RecvizitComp from "../components/RecvizitComp";
import Comp6 from './../components/comp6';

const Payment = () => {
  const { t, i18n } = useTranslation();
  function TranslateClick(lang) {
    i18n.changeLanguage(lang);
  }
  return (
    <div>
      <h1 className="text-[#203686] mt-10 font-bold mb-10 text-5xl w-[80%] m-auto">
        {t("section14.h1")}
      </h1>
      <section className="flex md:flex-row flex-col gap-5 mb-15 items-center justify-between w-[80%] m-auto ">
        <button className="shadow-2xl md:w-auto w-full rounded-xl py-3 px-12 text-[#70798E] hover:border border-gray-400 border hover:border-[#203686] hover:text-[#203686] font-bold ">
          {t("section14.h2")}
        </button>
        <button className="shadow-2xl md:w-auto w-full rounded-xl py-3 px-12 text-[#70798E] hover:border border-gray-400 border hover:border-[#203686] hover:text-[#203686] font-bold ">
          {t("section14.h3")}
        </button>
        <button className="shadow-2xl md:w-auto w-full rounded-xl py-3 px-12 text-[#70798E] hover:border border-gray-400 border hover:border-[#203686] hover:text-[#203686] font-bold ">
          {t("section14.h4")}
        </button>
      </section>
      <section className="w-[80%] m-auto mb-20 md:flex gap-15">
        <div className="bg-white md:pl-22 md:w-[65%] shadow-2xl rounded-2xl text-[#203686] font-bold p-5 md:p-10">
          <h1 className="md:text-5xl mb-8 md:w-130">{t("section15.h1")}</h1>
          <input
            className="bg-[#F4F7FB] py-3 mb-5 w-full px-4 md:w-[82%] rounded-xl outline-none"
            type="text"
            placeholder={t("section15.h2")}
          />
          <div className="md:flex mb-5 items-center gap-5">
            <input
              className="bg-[#F4F7FB] py-3 mb-5 w-full px-4 md:w-[40%] rounded-xl outline-none"
              type="text"
              placeholder={t("section15.h3")}
            />
            <input
              className="bg-[#F4F7FB] py-3 px-4 w-full md:w-[40%] rounded-xl outline-none"
              type="text"
              placeholder={t("section15.h4")}
            />
          </div>
          <div className="md:flex mb-5 items-center gap-5">
            <input
              className="bg-[#F4F7FB] py-3 mb-5 w-full px-4 md:w-[40%] rounded-xl outline-none"
              type="text"
              placeholder={t("section15.h5")}
            />
            <input
              className="bg-[#F4F7FB] py-3 px-4 w-full md:w-[40%] rounded-xl outline-none"
              type="text"
              placeholder={t("section15.h6")}
            />
          </div>
          <div className="flex mb-5 items-start gap-4">
            <input className="mt-2 w-4 h-4 md:inline hidden" type="checkbox" />
            <p className="text-[#70798E] md:inline hidden font-semibold md:w-[85%]">
              {t("section15.h7")}
            </p>
          </div>
          <button className="bg-[#FFED32] text-[#203686] w-full md:w-[88%] py-3 px-12 rounded-xl">
            {t("section15.h8")}
          </button>
        </div>
        <div className="text-[#203686] md:mt-auto mt-10 md:w-[30%] font-bold">
          <h1 className="text-xl text mb-2.5">{t("section15.h9")}</h1>
          <p className="text-[#70798E] mb-8 ">{t("section15.h10")}</p>
          <h1 className="text-xl text mb-2.5">{t("section15.h11")}</h1>
          <p className="text-[#70798E] mb-8 ">{t("section15.h12")}</p>
          <h1 className="text-xl text mb-2.5">{t("section15.h13")}</h1>
          <p className="text-[#70798E] mb-8 ">{t("section15.h14")}</p>
        </div>
      </section>
      <section className="mb-20">
        <Comp2 />
      </section>
      <RecvizitComp />
      <section className="w-[80%] m-auto mb-20">
        <Comp6 />
      </section>
    </div>
  );
};

export default Payment;
