import React from "react";
import { Link, Outlet } from "react-router";
import "../App.css";

import logo from "../assets/image copy 42.png";
import logoFooter from "../assets/logo.png";
import image2 from "../assets/image copy.png";
import image3 from "../assets/image copy 2.png";
import image4 from "../assets/image copy 3.png";
import image5 from "../assets/image copy 4.png";
import image6 from "../assets/Frame 1321317047.png";

import { useTranslation } from "react-i18next";

import { ModeToggle } from "@/components/mode-toggle";

const Layout = () => {
  const { t, i18n } = useTranslation();

  const TranslateClick = (lang) => {
    i18n.changeLanguage(lang);
  };
  return (
    <div>
      <header className="w-full md:shadow-none shadow-2xl md:px-auto px-5 sticky bg-white top-0 z-50 ">
        <div className="flex items-center py-5 justify-between w-[97%] m-auto">
          <div className="flex gap-4">
            <Link to="/">
              <img className="" src={logo} alt="" />
            </Link>
          </div>
          <div className="md:flex hidden items-center gap-4">
            <Link to="/dostavka">
              <p className="text-[#203686] font-bold">
                {t("headers.dastavka")}
              </p>
            </Link>
            <Link to="/products">
              <p className="text-[#203686] font-bold">{t("headers.product")}</p>
            </Link>
            <Link to="/payment">
              <p className="text-[#203686] font-bold">{t("headers.payment")}</p>
            </Link>
            <Link to="/contacts">
              <p className="text-[#203686] font-bold">{t("headers.contact")}</p>
            </Link>
            <Link to="/about">
              <p className="text-[#203686] font-bold">{t("headers.about")}</p>
            </Link>
            <Link to="/postavshikom">
              <p className="text-[#203686] font-bold">
                {t("headers.postavchikom")}
              </p>
            </Link>
            <Link to="/katalog">
              <p className="text-[#203686] font-bold">
                {t("headers.katalog2")}
              </p>
            </Link>
          </div>
          <div className="flex  items-center gap-10 md:gap-3">
            <button
              className="text-xs text-gray-900 underline"
              onClick={() => TranslateClick("en")}
            >
              EN
            </button>
            <button
              className="text-xs text-gray-900 underline"
              onClick={() => TranslateClick("ru")}
            >
              RU
            </button>
            <button
              className="text-xs text-gray-900 underline"
              onClick={() => TranslateClick("tj")}
            >
              TJ
            </button>
          </div>
          <div className="md:flex hidden items-center gap-5">
            <img src={image2} alt="" />
            <div className="">
              <p className="text-[#203686] font-bold text-[18px]">
                8 (495) 637-82-28
              </p>
              <p className="text-[#70798E] font-bold ">{t("headers.tell")}</p>
            </div>
          </div>
        </div>
        <div className="bg-[#203686] text-white font-bold md:py-3">
          <div className="w-[97%] md:flex hidden items-center justify-between m-auto">
            <div className="flex items-center gap-3">
              <img className="w-8 h-6" src={image3} alt="" />
              <p>Каталог товаров</p>
            </div>
            <input
              className="bg-white text-black rounded-xl w-94 outline-none py-3 px-4 "
              type="text"
              placeholder="Поиск"
            />
            <div className="flex items-center gap-2">
              <img className="w-6 h-6" src={image4} alt="" />
              <p>Избранное</p>
            </div>
            <div className="flex items-center gap-2">
              <Link to="/korzina">
                <img src={image5} alt="" />
              </Link>
              <p>10 000,00 ₽</p>
            </div>
            <ModeToggle />
          </div>
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="bg-[#203686] font-bold text-white py-15">
        <div className="w-[90%] md:flex justify-between m-auto">
          <div className="">
            <div className="flex mb-8 items-center gap-4">
              <img src={logoFooter} alt="" />
              <p className="text-xs">
                Поставки продуктов питания оптом <br /> для ресторанов,
                маркетов, оптовиков
              </p>
            </div>
            <p className="mb-8">{t("footer.p1")}</p>
            <p className="mb-8">{t("footer.p2")}</p>
            <h2 className="text-2xl mb-8">{t("footer.p3")}</h2>
            <img src={image6} alt="" />
          </div>
          <div className="">
            <p className="mb-6 text-[#F4F7FB]">{t("footer.p4")}</p>
            <p className="mb-6">{t("footer.p5")}</p>
            <p className="mb-6">{t("footer.p6")}</p>
            <p className="mb-6">{t("footer.p7")}</p>
            <p className="mb-6">{t("footer.p8")}</p>
            <p className="mb-6">{t("footer.p9")}</p>
          </div>
          <div className="">
            <p className="mb-6 text-[#F4F7FB]">{t("footer.p10")}</p>
            <p className="mb-4">
              {t("footer.p11")} <br />
            </p>
            <p className="mb-4">{t("footer.p12")}</p>
            <p className="mb-4">{t("footer.p13")}</p>
            <p className="mb-4">{t("footer.p14")}</p>
            <p className="mb-4">{t("footer.p15")}</p>
          </div>
          <div className="">
            <p className="mb-6 text-[#F4F7FB]">{t("footer.p10")}</p>
            <p className="mb-4">
              {t("footer.p11")} <br />
            </p>
            <p className="mb-4">{t("footer.p12")}</p>
            <p className="mb-4">{t("footer.p13")}</p>
            <p className="mb-4">{t("footer.p14")}</p>
            <p className="mb-4">{t("footer.p15")}</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
