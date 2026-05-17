import React from "react";
import { useTranslation } from "react-i18next";

import image1AboutPage from "../assets/Frame 1321317016 (1).png";
import Comp3 from "../components/comp3";
import Comp1 from "../components/comp1";
import Comp2 from "../components/comp2";
import Camp4 from "../components/camp4";
import Comp4 from "../components/comp4";
import Comp6 from "../components/comp6";

const About = () => {
  const { t, i18n } = useTranslation();
  function TranslateClick(lang) {
    i18n.changeLanguage(lang);
  }
  return (
    <div className="">
      <h1 className="text-5xl w-[90%] m-auto text-[#203686] font-bold my-10">
        {t("headers.about")}
      </h1>
      <img className="mb-20 w-[90%] m-auto " src={image1AboutPage} alt="" />
      <section className="mb-20 w-[90%] m-auto">
        <h1 className="text-[#203686] font-bold mb-3 md:mb-5 text-2xl md:text-3xl lg:text-5xl">
          {t("section6.h19")}
        </h1>
        <div className="flex flex-col sm:flex-row items-start sm:items-center mb-8 md:mb-10 gap-4 sm:gap-8 md:gap-10">
          <p className="text-[#203686] font-semibold text-xs md:text-sm">
            {t("section6.h20")}
          </p>
          <p className="text-[#203686] font-semibold text-xs md:text-sm">
            {t("section6.h21")}
          </p>
        </div>
        <Comp3 />
      </section>
      <section className=" w-[90%] m-auto">
        <h1 className="w-full md:w-150 m-auto text-[#203686] text-2xl md:text-3xl lg:text-4xl mb-8 md:mb-10 font-bold">
          {t("section4.h1")}
        </h1>
        <Comp1 />
      </section>
      <Comp2 />
      <section className="w-[80%] m-auto mb-20">
        <Camp4 />
      </section>
      <section className="w-[80%] m-auto mb-20">
        <Comp4 />
      </section>
      <section className="w-[80%] m-auto mb-20">
        <Comp6 />
      </section>
    </div>
  );
};

export default About;
