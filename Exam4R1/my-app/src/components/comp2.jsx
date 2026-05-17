import React from "react";
import { useTranslation } from "react-i18next";
import image3 from "../assets/Frame 1618868134.png";
import image5 from "../assets/smartphone_14_in_hand_mockup_perspective_left 1.png";

const Comp2 = () => {
  const { t, i18n } = useTranslation();
  function TranslateClick(lang) {
    i18n.changeLanguage(lang);
  }
  return (
    <div>
      <div className="md:w-[93%] w-[95%] m-auto rounded-3xl mb-20 bg-gray-400 text-white p-5 md:p-10">
        <div className="md:flex items-center justify-between">
          <div className="">
            <h1 className="md:text-6xl text-xl w-138 font-bold mb-5">
              {t("section6.h17")}
            </h1>
            <p className="w-80.5 mb-15">{t("section6.h18")}</p>
            <img src={image3} alt="" />
            <div className="flex mt-5 items-start gap-4">
              <input type="checkbox" className="mt-3 w-4 h-4" />
              <p className="w-88">
                Нажимая на кнопку, вы соглашаетесь с политикой
                конфиденциальности ресурса
              </p>
            </div>
          </div>
          <img src={image5} alt="" />
        </div>
      </div>
    </div>
  );
};

export default Comp2;
