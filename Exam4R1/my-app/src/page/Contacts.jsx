import React from "react";
import { useTranslation } from "react-i18next";

import images8 from "../assets/Rectangle 34624502.svg";
import images9 from "../assets/image copy 35.png";
import images10 from "../assets/image copy 36.png";
import Comp2 from "../components/comp2";
import Comp4 from "../components/comp4";
import Comp6 from "../components/comp6";
import RecvizitComp from "../components/RecvizitComp";

const Contacts = () => {
  const { t, i18n } = useTranslation();
  function TranslateClick(lang) {
    i18n.changeLanguage(lang);
  }
  return (
    <div className="mt-10">
      <section className="md:w-[80%] w-[90%] m-auto mb-20">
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
      <RecvizitComp />
      <Comp2 />
      <section className="md:w-[80%] w-[90%] m-auto mb-20">
        <Comp4 />
      </section>
      <section className="md:w-[80%] w-[90%] m-auto mb-20">
        <Comp6 />
      </section>
    </div>
  );
};

export default Contacts;
