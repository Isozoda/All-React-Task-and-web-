import React from "react";
import Logo from "./assets/image 1 (1).png";
import Img1 from "./assets/TDV_M63_010 1.png";
import Cards from "./components/cards";
import PersonImage from "./assets/Mask group (21).png";
import imgg from "./assets/Rectangle 5 (2).png";
import imgg2 from "./assets/Rectangle 5 (3).png";
import imgg3 from "./assets/Rectangle 5 (4).png";
import imgg5 from "./assets/Скрол.png";
import loggo from "./assets/image 4.png";
import Cards2 from "./components/cards2";
import Cards4 from "./components/cards4";
import Cardss from "./components/cardss";
import Cardsmany from "./components/cardsmany";
import sumsung from "./assets/6.png";
import nana from "./assets/image 7.png";
import map from "./assets/Rectangle 175.png";

const App = () => {
  return (
    <div>
      <header className="md:flex justify-between items-center py-5 mb-8 w-[90%] m-auto">
        <img src={Logo} alt="" />
        <p className="hidden md:inline">Врачи</p>
        <p className="hidden md:inline">Услуги</p>
        <p className="hidden md:inline">Диагностика</p>
        <p className="hidden md:inline">Анализы</p>
        <p className="hidden md:inline">Акции</p>
        <p className="hidden md:inline">Пациентам</p>
        <p className="hidden md:inline">клинике</p>
        <p className="hidden md:inline">Отзывы</p>
        <p className="hidden md:inline">Контакты</p>
      </header>

      <div className="bg-green-500 mb-32 text-white font-bold">
        <div className="md:flex items-center justify-between w-[90%] m-auto">
          <div className="text">
            <h1 className="text-6xl mb-5">
              Lorem ipsum <br /> dolor sit amet, <br /> consectetur
            </h1>
            <p className="text-[16px] mb-8">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. <br />
              Viverra amet dolor sed mi tincidunt pharetra montes. Lorem <br />
              ipsum dolor sit amet, consectetur adipiscing elit. Viverra <br />
              amet dolor sed mi tincidunt pharetra montes.
            </p>
            <button className="text-[#279A59] bg-white rounded-[30px] py-3 px-15">
              Подробнее
            </button>
          </div>
          <img src={Img1} alt="" />
        </div>
      </div>

      <section className="w-[90%] m-auto text-[#0D233B] mb-32">
        <Cards
          name="Немного о нас"
          p1="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ipsum diam
          pretium risus, ultrices felis a. Adipiscing maecenas mattis
          ullamcorper magnis eget varius. At lobortis tristique mattis orci
          aenean. Pretium, posuere tristique id potenti ac. Ac praesent arcu
          vitae arcu. Velit ut et, leo, augue bibendum euismod in. Turpis massa,
          commodo vestibulum bibendum amet orci velit, risus. Semper mauris
          curabitur auctor id amet mauris lacus. Ut quis nisi, ac consequat sed
          massa egestas. Sed adipiscing scelerisque enim, id amet eget. Ipsum
          dui a bibendum quisque in."
          p2="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ipsum diam
          pretium risus, ultrices felis a. Adipiscing maecenas mattis
          ullamcorper magnis eget varius. At lobortis tristique mattis orci
          aenean. Pretium, posuere tristique id potenti ac."
          img={PersonImage}
        />
      </section>

      <section className="w-[90%] m-auto mb-32">
        <div className="md:flex items-center mb-10 justify-between">
          <h1 className="text-5xl font-bold ">Направления нашей работы</h1>
          <button className="text-[16px] text-white py-3 px-8 bg-[#3BB96D] rounded-2xl">
            Все направления
          </button>
        </div>
        <div className="grid md:grid-cols-4 gap-5">
          <Cards2 text="lorem" img={imgg} />
          <Cards2 text="lorem" img={imgg} />
          <Cards2 text="lorem" img={imgg2} />
          <Cards2 text="lorem" img={imgg3} />
        </div>
      </section>

      <section className="bg-[#F1F5F8] text-[#0D233B] font-bold mb-32 py-24">
        <div className="w-[90%] m-auto ">
          <div className="flex items-center mb-10 justify-between">
            <h1 className="text-5xl">Наши специалисты</h1>
            <img src={imgg5} alt="" />
          </div>
          <div className="grid md:grid-cols-4 gap-5 mb-13">
            <Cards4 />
            <Cards4 />
            <Cards4 />
            <Cards4 />
          </div>
          <button className="text-[#3BB96D] ml-150 mt-10 bg-transparent border-2 border-[] text-[16px] px-11 py-3 rounded-2xl">
            Все специалисты
          </button>
        </div>
      </section>

      <section className="w-[90%] m-auto mb-32">
        <h1 className="text-[#000000] text-5xl mb-10">Наши акции</h1>
        <div className="md:flex items-center gap-5">
          <div className="flex items-end justify-between w-[561px] rounded-2xl bg-[#3BB96D] text-white p-7">
            <div className="">
              <h1 className="text-4xl font-bold mb-5">Скидка -20% на МРТ</h1>
              <p className="text-[16px] w-[318px] mb-5">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra
                amet dolor sed mi tincidunt pharetra montes. Lorem ipsum dolor
                sit amet, consectetur adipiscing elit. Viverra amet dolor sed mi
                tincidunt pharetra montes.
              </p>
              <p className="text-[16px] font-bold mb-2">Акция действует до </p>
              <h2 className="text-xl font-bold mb-5">22.03.2023</h2>
              <button className="text-[#3BB96D] bg-white py-3 px-11 mb-2">
                Подробнее
              </button>
            </div>
            <img className="relative right-28 w-[250px]" src={loggo} alt="" />
          </div>
          <div className="grid md:grid-cols-2 gap-5">
            <div className="flex items-end justify-between rounded-2xl bg-[#6567F2] text-white p-7">
              <div className="">
                <h1 className="text-3xl font-bold mb-5">Скидка -20% на МРТ</h1>
                <p className="text-[16px] font-bold mb-2">
                  Акция действует до{" "}
                </p>
                <h2 className="text-xl font-bold mb-5">22.03.2023</h2>
                <button className="text-[#3BB96D] bg-white py-3 px-11 mb-2">
                  Подробнее
                </button>
              </div>
              <img className="w-[139px] h-[123px]" src={loggo} alt="" />
            </div>
            <div className="flex items-end justify-between rounded-2xl bg-[#F57676] text-white p-7">
              <div className="">
                <h1 className="text-3xl font-bold mb-5">Скидка -20% на МРТ</h1>
                <p className="text-[16px] font-bold mb-2">
                  Акция действует до{" "}
                </p>
                <h2 className="text-xl font-bold mb-5">22.03.2023</h2>
                <button className="text-[#3BB96D] bg-white py-3 px-11 mb-2">
                  Подробнее
                </button>
              </div>
              <img className="w-[139px] h-[123px]" src={loggo} alt="" />
            </div>
            <div className="md:flex items-end justify-between rounded-2xl bg-[#FFDB5C] text-black p-7">
              <div className="">
                <h1 className="text-3xl font-bold mb-5">Скидка -20% на МРТ</h1>
                <p className="text-[16px] font-bold mb-2">
                  Акция действует до{" "}
                </p>
                <h2 className="text-xl font-bold mb-5">22.03.2023</h2>
                <button className="text-[#3BB96D] bg-white py-3 px-11 mb-2">
                  Подробнее
                </button>
              </div>
              <img className="w-[139px] h-[123px]" src={loggo} alt="" />
            </div>
            <div className="md:flex items-end justify-between rounded-2xl bg-[#27C8DA] text-white p-7">
              <div className="">
                <h1 className="text-3xl font-bold mb-5">Скидка -20% на МРТ</h1>
                <p className="text-[16px] font-bold mb-2">
                  Акция действует до{" "}
                </p>
                <h2 className="text-xl font-bold mb-5">22.03.2023</h2>
                <button className="text-[#3BB96D] bg-white py-3 px-11 mb-2">
                  Подробнее
                </button>
              </div>
              <img className="w-[139px] h-[123px]" src={loggo} alt="" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F1F5F8] py-[130px] text-[#000000] mb-32">
        <div className="w-[90%] m-auto">
          <h1 className="text-5xl mb-10 font-bold">Стационар</h1>
          <div className="md:flex justify-between gap-5 items-center mb-20">
            <Cardss />
            <Cardss />
            <Cardss />
          </div>
          <Cards
            name="Немного о нас"
            p1="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ipsum diam
          pretium risus, ultrices felis a. Adipiscing maecenas mattis
          ullamcorper magnis eget varius. At lobortis tristique mattis orci
          aenean. Pretium, posuere tristique id potenti ac. Ac praesent arcu
          vitae arcu. Velit ut et, leo, augue bibendum euismod in. Turpis massa,
          commodo vestibulum bibendum amet orci velit, risus. Semper mauris
          curabitur auctor id amet mauris lacus. Ut quis nisi, ac consequat sed
          massa egestas. Sed adipiscing scelerisque enim, id amet eget. Ipsum
          dui a bibendum quisque in."
            p2="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ipsum diam
          pretium risus, ultrices felis a. Adipiscing maecenas mattis
          ullamcorper magnis eget varius. At lobortis tristique mattis orci
          aenean. Pretium, posuere tristique id potenti ac."
            img={PersonImage}
          />
        </div>
      </section>

      <section className="w-[90%] m-auto ">
        <h1 className="text-[#000000] text-5xl mb-10">Наше оборудование</h1>
        <div className="grid md:grid-cols-3 gap-5 mb-36">
          <Cardsmany />
          <Cardsmany />
          <Cardsmany />
        </div>
      </section>

      <section className="w-[90%] m-auto mb-56">
        <h1 className="text-5xl mb-5 font-bold">Наши партнеры</h1>
        <div className="grid grid-cols-2 md:grid-cols-6 gap-5">
          <img className="grid" src={sumsung} alt="" />
          <img className="grid" src={sumsung} alt="" />
          <img className="grid" src={sumsung} alt="" />
          <img className="grid" src={sumsung} alt="" />
          <img className="grid" src={sumsung} alt="" />
          <img className="grid" src={sumsung} alt="" />
          <img className="grid" src={sumsung} alt="" />
          <img className="grid" src={sumsung} alt="" />
          <img className="grid" src={sumsung} alt="" />
          <img className="grid" src={sumsung} alt="" />
          <img className="grid" src={sumsung} alt="" />
          <img className="grid" src={sumsung} alt="" />
        </div>
      </section>

      <section className="w-[90%] m-auto ">
        <h1 className="text-5xl mb-10 font-bold">Наши лицензии</h1>
        <div className="grid md:grid-cols-4 gap-5">
          <img src={nana} alt="" />
          <img src={nana} alt="" />
          <img src={nana} alt="" />
          <img src={nana} alt="" />
        </div>
      </section>

      <section className="bg-black text-white p-5">
        <div className="md:flex justify-between items-center w-[90%] m-auto">
          <div className="">
            <h1 className="text-5xl font-bold mb-7">Наши контакты</h1>
            <p className="mb-5">Адрес</p>
            <p className="mb-5">г. Томск, ул. 79 Гвардейской дивизии, 6</p>
            <p className="mb-5">Телефон</p>
            <p className="mb-5">8 (3822) 50-00-49</p>
            <p className="mb-5">Почта</p>
            <p className="mb-5">info@docnear.ru</p>
            <button className="bg-[#3BB96D] mb-5 rounded-2xl text-white py-3 px-11">
              Записаться на прием
            </button>
          </div>
          <img src={map} alt="" />
        </div>
      </section>
    </div>
  );
};

export default App;
