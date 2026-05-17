import Comp2 from "@/components/comp2";
import Comp6 from "@/components/comp6";
import ComplastInfoFish from "@/components/complastInfoFish";
import { Button, Input, Modal } from "antd";
import React, { use, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

import image3 from "../assets/image copy 43.png";
import image4 from "../assets/image copy 44.png";
import axios from "axios";

let url = "http://37.27.29.18:8001/api/categories";

const Katalog = () => {
  const { t, i18n } = useTranslation();

  const TranslateClick = (lang) => {
    i18n.changeLanguage(lang);
  };

  // get

  let [users, setUsers] = useState([]);

  async function get() {
    try {
      let { data } = await axios.get(url);
      setUsers(data.data);
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    get();
  }, []);

  //  delete

  async function deleteUser(id) {
    try {
      await axios.delete(`${url}?id=${id}`);
      get();
    } catch (error) {
      console.error(error);
    }
  }
  // add

  const [isModalOpen, setIsModalOpen] = useState(false);

  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleOk = () => {
    setIsModalOpen(false);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  async function addName(e) {
    e.preventDefault();
    try {
      await axios.post(url, {
        Name: e.target["Inpname"].value,
      });
      get();
      handleCancel();
      e.target.reset();
    } catch (error) {
      console.error(error);
    }
  }

  // edit

  const [isModalOpenE, setIsModalOpenE] = useState(false);
  let [inpNameE, setInpNameE] = useState("");
  let [idx, setIdx] = useState(null);

  const showModalE = () => {
    setIsModalOpenE(true);
  };

  const handleOkE = () => {
    setIsModalOpenE(false);
  };

  const handleCancelE = () => {
    setIsModalOpenE(false);
  };

  async function editUser(e) {
    e.preventDefault();
    try {
      await axios.put(url, {
        id: idx,
        name: inpNameE,
      });
      get();
      handleCancelE();
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div>
      <p className="text-[#70798E] font-bold w-[90%] m-auto my-10">
        Главная / Каталог / Свежемороженая рыба
      </p>
      <section className="md:flex w-[95%] mt-10 md:mt-30 m-auto items-start gap-15">
        <div className="left md:w-[22%] text-[#203686] font-bold">
          <div className="flex border mb-3 p-3 rounded-xl items-start gap-5">
            <img src={image3} alt="" />
            <p className="text-[#203686] font-bold">Свежемороженая рыба</p>
          </div>
          <div className="flex border p-3 hover:border-2 hover:border-[#F4F7FB] rounded-xl mb-3 items-start gap-5">
            <img className="w-7 h-7" src={image4} alt="" />
            <p className="text-[#203686] font-bold">Филе рыбы, стейки, фарш</p>
          </div>
          <div className="flex border p-3 hover:border-2 hover:border-[#F4F7FB] rounded-xl mb-3 items-start gap-5">
            <img className="w-7 h-7" src={image4} alt="" />
            <p className="text-[#203686] font-bold">Филе рыбы, стейки, фарш</p>
          </div>
          <div className="flex border p-3 hover:border-2 hover:border-[#F4F7FB] rounded-xl mb-3 items-start gap-5">
            <img className="w-7 h-7" src={image4} alt="" />
            <p className="text-[#203686] font-bold">Креветки / Морепродукты</p>
          </div>
          <div className="flex border p-3 hover:border-2 hover:border-[#F4F7FB] rounded-xl mb-3 items-start gap-5">
            <img className="w-7 h-7" src={image3} alt="" />
            <p className="text-[#203686] font-bold">
              Морепродукты для японской кухни
            </p>
          </div>
          <div className="flex border p-3 hover:border-2 hover:border-[#F4F7FB] rounded-xl mb-3 items-start gap-5">
            <img className="w-7 h-7" src={image3} alt="" />
            <p className="text-[#203686] font-bold">Фасованная рыба «Экор»</p>
          </div>
          <div className="flex border p-3 hover:border-2 hover:border-[#F4F7FB] rounded-xl mb-3 items-start gap-5">
            <img className="w-7 h-7" src={image4} alt="" />
            <p className="text-[#203686] font-bold">Полуфабрикаты</p>
          </div>
          <div className="flex border p-3 hover:border-2 hover:border-[#F4F7FB] rounded-xl mb-3 items-start gap-5">
            <img className="w-7 h-7" src={image4} alt="" />
            <p className="text-[#203686] font-bold">
              Готовая продукция «Экор»{" "}
            </p>
          </div>
          <div className="flex border p-3 hover:border-2 hover:border-[#F4F7FB] rounded-xl mb-3 items-start gap-5">
            <img className="w-7 h-7" src={image4} alt="" />
            <p className="text-[#203686] font-bold">Мясо, птица</p>
          </div>
          <div className="flex border p-3 hover:border-2 hover:border-[#F4F7FB] rounded-xl mb-3 items-start gap-5">
            <img className="w-7 h-7" src={image3} alt="" />
            <p className="text-[#203686] font-bold">Замороженные овощи </p>
          </div>
          <div className="flex border p-3 hover:border-2 hover:border-[#F4F7FB] rounded-xl mb-3 items-start gap-5">
            <img className="w-7 h-7" src={image3} alt="" />
            <p className="text-[#203686] font-bold">Консервация</p>
          </div>
          <div className="flex border p-3 hover:border-2 hover:border-[#F4F7FB] rounded-xl mb-3 items-start gap-5">
            <img className="w-7 h-7" src={image4} alt="" />
            <p className="text-[#203686] font-bold">Изделия из теста</p>
          </div>
          <div className="flex border p-3 hover:border-2 hover:border-[#F4F7FB] rounded-xl mb-3 items-start gap-5">
            <img className="w-7 h-7" src={image4} alt="" />
            <p className="text-[#203686] font-bold">Охлаждённая рыба</p>
          </div>
          <div className="flex border p-3 hover:border-2 hover:border-[#F4F7FB] rounded-xl mb-3 items-start gap-5">
            <img className="w-7 h-7" src={image4} alt="" />
            <p className="text-[#203686] font-bold">Икра красная </p>
          </div>
          <div className="flex border p-3 hover:border-2 hover:border-[#F4F7FB] rounded-xl mb-3 items-start gap-5">
            <img className="w-7 h-7" src={image4} alt="" />
            <p className="text-[#203686] font-bold">
              Масло и молочная продукция{" "}
            </p>
          </div>
          <div className="flex border p-3 hover:border-2 hover:border-[#F4F7FB] rounded-xl mb-3 items-start gap-5">
            <img className="w-7 h-7" src={image4} alt="" />
            <p className="text-[#203686] font-bold">Бакалея и специи </p>
          </div>
          <div className="flex border p-3 mb-10 hover:border-2 hover:border-[#F4F7FB] rounded-xl items-start gap-5">
            <img className="w-7 h-7" src={image4} alt="" />
            <p className="text-[#203686] font-bold">Масло растительное </p>
          </div>

          <div className="">
            <h1 className="text-xl">{t("section17.h31")}</h1>
            <div className="p-6 font-sans">
              <div className="text-lg font-semibold mb-3">Вид заморозки</div>

              <div className="mb-6 py-2">
                <div className="flex items-center">
                  <input type="checkbox" className="mr-2" /> Быстрая заморозка
                </div>
                <div className="flex items-center">
                  <input type="checkbox" className="mr-2" />
                  Медленная заморозка
                </div>
                <div className="flex items-center">
                  <input type="checkbox" className="mr-2" /> Бомбизированная
                  заморозка
                </div>
                <div className="flex items-center">
                  <input type="checkbox" className="mr-2" /> Заморозка в ледяную
                  глазурь
                </div>
                <div className="flex items-center">
                  <input type="checkbox" className="mr-2" /> Плавающая заморозка
                </div>
              </div>

              <div className="text-lg font-semibold mb-3">
                Температура хранения, °C
              </div>

              <div className="mb-6 py-2">
                <div className="flex items-center">
                  <input type="checkbox" className="mr-2" /> -18 и ниже
                </div>
                <div className="flex items-center">
                  <input type="checkbox" className="mr-2" /> от -10 до -12
                </div>
                <div className="flex items-center">
                  <input type="checkbox" className="mr-2" /> от -4 до -6
                </div>
                <div className="flex items-center">
                  <input type="checkbox" className="mr-2" /> от 0 до -2
                </div>
              </div>

              <div className="text-lg font-semibold mb-3">
                Температура хранения
              </div>

              <div className="mb-6 text-gray-700">
                % остатка срока годности для серии, которой больше на остатках
              </div>

              <Button
                type="primary"
                onClick={showModal}
                className="w-full mb-8"
              >
                Add New
              </Button>

              {users.map((e) => {
                return (
                  <div key={e.id} className="shadow-lg mb-4 p-4 rounded-xl">
                    <p>{e.name}</p>
                    <div className="flex my-5 items-center justify-end gap-10">
                      <svg
                        onClick={() => deleteUser(e.id)}
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        stroke-width="1.5"
                        stroke="red"
                        class="size-6"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
                        />
                      </svg>
                      <svg
                        onClick={() => {
                          setIdx(e.id);
                          setInpNameE(e.name);
                          showModalE();
                        }}
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        stroke-width="1.5"
                        stroke="currentColor"
                        class="size-6"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.832 19.82a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.863 4.487Zm0 0L19.5 7.125"
                        />
                      </svg>
                    </div>
                  </div>
                );
              })}
              <div className="flex mt-15 items-center justify-between">
                <button className="border border-blue-950 py-3 px-5 rounded-xl">
                  Сбросить
                </button>
                <button className="bg-[#FFED32] text-blue-950 py-3 px-5 rounded-xl">
                  Сбросить
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="right md:w-[90%] text-[#203686] font-bold">
          <h1 className="md:text-5xl text-2xl mb-3">{t("section18.h2")}</h1>
          <p className="w-[90%] mb-10 mt-8">{t("section18.h3")}</p>
          <div className="flex w-[95%] items-center justify-between">
            <Button className="mb-5">Популярные</Button>
            <Button className="mb-5">Показать по 30</Button>
          </div>
          <div className="w-full mb-15">
            <ComplastInfoFish />
          </div>
          <div className="w-full mb-15">
            <ComplastInfoFish />
          </div>
          <Comp2 />
          <div className="w-full mb-15">
            <ComplastInfoFish />
          </div>
          <div className="w-full mb-15">
            <ComplastInfoFish />
          </div>
        </div>
      </section>

      <section className="w-[90%] mb-20 m-auto">
        <Comp6 />
      </section>
      <Modal
        title="Add Modal"
        closable={{ "aria-label": "Custom Close Button" }}
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
        footer={null}
      >
        <form onSubmit={(e) => addName(e)}>
          <Input placeholder="Name" name="Inpname" />
          <button
            type="submit"
            className="bg-blue-600 text-white py-2 px-4 rounded-xl w-full mt-5"
          >
            Save
          </button>
        </form>
      </Modal>
      {/* edit modal */}
      <Modal
        title="Edit Modal"
        closable={{ "aria-label": "Custom Close Button" }}
        open={isModalOpenE}
        onOk={handleOkE}
        onCancel={handleCancelE}
        footer={null}
      >
        <input
          type="text"
          className="w-full mt-3 py-2 border mb-3 px-5 rounded-xl"
          value={inpNameE}
          onChange={(e) => setInpNameE(e.target.value)}
          placeholder="Name:"
        />
        <button
          onClick={editUser}
          className="py-1.5 bg-blue-600 text-white rounded-xl w-full"
        >
          Save
        </button>
      </Modal>
    </div>
  );
};

export default Katalog;
