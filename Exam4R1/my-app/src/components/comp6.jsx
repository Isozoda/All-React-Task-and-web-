import React from "react";
import images from "../assets/Frame 1321317016.png";
import { useTranslation } from "react-i18next";
import { Button } from "antd";

const Comp6 = () => {
  const { t, i18n } = useTranslation();
  function TranslateClick(lang) {
    i18n.changeLanguage(lang);
  }
  return (
    <div>
      <div className="md:flex gap-8 shadow-2xl rounded-3xl">
        <img src={images} alt="" />
        <div className="p-10">
          <h1 className="text-[#203686] font-bold mb-8 text-2xl md:text-5xl">
            {t("section7.h5")}
          </h1>
          <div className="">
            <input className="w-[90%] outline-none border border-[#DDE1E6] bg-[#F4F7FB] text-[#70798E] py-3 px-4 rounded-xl mb-3" type="text" placeholder={t("section7.h6")} />
            <input className="w-[90%] outline-none border border-[#DDE1E6] bg-[#F4F7FB] text-[#70798E] py-3 px-4 rounded-xl mb-3" type="number" placeholder={t("section7.h7")} />
            <input className="w-[90%] outline-none border border-[#DDE1E6] bg-[#F4F7FB] text-[#70798E] py-3 px-4 rounded-xl mb-3" type="email" placeholder={t("section7.h8")} />
            <div className="flex mt-5 mb-10 items-start gap-4 ">
                <input type="checkbox" className="w-4 h-4 mt-2" />
                <p className="text-[#70798E] font-semibold ">{t("section7.h9")}</p>
            </div>
            <Button className="w-full">{t("section7.h10")}</Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Comp6;
