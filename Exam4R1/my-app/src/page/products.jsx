import { Button, Input, Modal } from "antd";
import axios from "axios";
import React, { useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";

import image3 from "../assets/image copy 41.png";
import ComplastInfoFish from "@/components/complastInfoFish";
import Comp2 from "@/components/comp2";
import Comp6 from "@/components/comp6";

let url = "http://37.27.29.18:8001/api/to-dos";
let urlImage = "http://37.27.29.18:8001/images";
let urlCheck = "http://37.27.29.18:8001/completed";

const Products = () => {
  const { t, i18n } = useTranslation();
  function TranslateClick(lang) {
    i18n.changeLanguage(lang);
  }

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

  // delete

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

  let addUser = useCallback(async (e) => {
    e.preventDefault();
    let formdata = new FormData();
    let file = e.target["inpImg"].files;
    for (let i = 0; i < file.length; i++) {
      formdata.append("Images", file[i]);
    }
    formdata.append("Name", e.target["inpName"].value);
    formdata.append("Description", e.target["inpDesc"].value);

    try {
      await axios.post(url, formdata);
      e.target.reset();
      get();
      handleCancel();
    } catch (error) {
      console.error(error);
    }
  });

  // checkboxChange

  async function changeStatus(id) {
    try {
      await axios.put(`${urlCheck}?id=${id}`);
      get();
    } catch (error) {
      console.error(error);
    }
  }

  // edit

  const [isModalOpenE, setIsModalOpenE] = useState(false);
  let [inpNameE, setInpNameE] = useState("");
  let [inpDescE, setInpDescE] = useState("");
  let [idx, setIdx] = useState(null);

  const showModalE = () => {
    setIsModalOpenE(true);
  };

  const handleOkE = () => {
    setIsModalOpen(false);
  };

  const handleCancelE = () => {
    setIsModalOpenE(false);
  };

  let editUser = useCallback(async (e) => {
    e.preventDefault();
    try {
      await axios.put(url, {
        id: idx,
        name: inpNameE,
        description: inpDescE,
      });
      get();
      handleCancelE();
    } catch (error) {
      console.error(error);
    }
  });

  let [idxImage, setIdxImage] = useState(null);

  const [isModalOpenImage, setIsModalOpenImage] = useState(false);

  const showModalImage = () => {
    setIsModalOpenImage(true);
  };

  const handleCancelImage = () => {
    setIsModalOpenImage(false);
  };

  let addImage = useCallback(async (e) => {
    e.preventDefault();
    let formData = new FormData();
    let file = e.target["inpAddImage"].files;
    for (let i = 0; i < file.length; i++) {
      formData.append("Images", file[i]);
    }
    try {
      await axios.post(`${url}/${idxImage}/images`, formData);
      get();
      handleCancelImage();
    } catch (error) {
      console.error(error);
    }
  });

  // deleteImage

  let deletImg = useCallback(async (idImage) => {
    try {
      await axios.delete(`${url}/images/${idImage}`);
      get();
    } catch (error) {
      console.error(error);
    }
  });

  return (
    <div className="mt-10">
      <section className="w-[90%] m-auto mb-15">
        <h1 className="text-[#203686] py-5 md:w-200 text-2xl border-b border-b-[#2036864D] border-dashed font-bold mb-5 md:text-5xl">
          {t("section16.h1")}
        </h1>
        <Button onClick={showModal} className="md:mb-10 md:w-auto w-full md:ml-5" type="primary">
          Add New Product
        </Button>
        <div className="grid md:grid-cols-4 gap-5">
          {users.map((e) => {
            return (
              <div key={e.id} className="shadow-2xl rounded-2xl p-5">
                {e.images.slice(0, 1).map((img) => {
                  return (
                    <div key={img.id} className="">
                      <img
                        className="mb-5 w-full h-50"
                        src={`${urlImage}/${img.imageName}`}
                        alt=""
                      />
                      <Button
                        onClick={() => deletImg(img.id)}
                        className="mb-4"
                        danger
                      >
                        DlImg
                      </Button>
                    </div>
                  );
                })}
                <Button
                  onClick={() => {
                    setIdxImage(e.id);
                    showModalImage();
                  }}
                >
                  Add Image
                </Button>
                <h1 className="text-[#203686] font-bold mb-2 text-xl">
                  {e.name}
                </h1>
                <p className="text-gray-600 font-semibold">{e.description}</p>
                <div className="flex items-start justify-between">
                  {e.isCompleted && (
                    <p className="font-bold m-5 text-start text-green-600">
                      Active
                    </p>
                  )}
                  {!e.isCompleted && (
                    <p className="font-bold m-5 text-start text-red-600">
                      InActive
                    </p>
                  )}
                  <div className="flex mt-5 items-center gap-5">
                    <svg
                      onClick={() => deleteUser(e.id)}
                      className="text-red-600 w-8 h-8"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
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
                        setInpDescE(e.description);
                        showModalE();
                      }}
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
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
                    <Link to={`/info/${e.id}`}>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke-width="1.5"
                        stroke="currentColor"
                        class="size-6"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z"
                        />
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                        />
                      </svg>
                    </Link>
                    <input
                      onClick={() => changeStatus(e.id)}
                      type="checkbox"
                      className="w-5 h-5"
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
      <section className="md:flex w-[90%] mt-30 m-auto items-start gap-15">
        <div className="left md:w-[22%] text-[#203686] font-bold">
          <div className="flex border mb-3 p-3 rounded-xl items-start gap-5">
            <img src={image3} alt="" />
            <p className="text-[#203686] font-bold">Филе рыбы, стейки, фарш</p>
          </div>
          <p className="p-3 hover:border-2 hover:border-[#F4F7FB] rounded-xl mb-3">
            {t("section17.h16")}
          </p>
          <p className="p-3 hover:border-2 hover:border-[#F4F7FB] rounded-xl mb-3">
            {t("section17.h17")}  
          </p>
          <p className="p-3 hover:border-2 hover:border-[#F4F7FB] rounded-xl mb-3">
            {t("section17.h18")}
          </p>
          <p className="p-3 hover:border-2 hover:border-[#F4F7FB] rounded-xl mb-3">
            {t("section17.h19")}
          </p>
          <p className="p-3 hover:border-2 hover:border-[#F4F7FB] rounded-xl mb-3">
            {t("section17.h20")}
          </p>
          <p className="p-3 hover:border-2 hover:border-[#F4F7FB] rounded-xl mb-3">
            {t("section17.h21")}
          </p>
          <p className="p-3 hover:border-2 hover:border-[#F4F7FB] rounded-xl mb-3">
            {t("section17.h22")}
          </p>
          <p className="p-3 hover:border-2 hover:border-[#F4F7FB] rounded-xl mb-3">
            {t("section17.h23")}
          </p>
          <p className="p-3 hover:border-2 hover:border-[#F4F7FB] rounded-xl mb-3">
            {t("section17.h24")}
          </p>
          <p className="p-3 hover:border-2 hover:border-[#F4F7FB] rounded-xl mb-3">
            {t("section17.h25")}
          </p>
          <p className="p-3 hover:border-2 hover:border-[#F4F7FB] rounded-xl mb-3">
            {t("section17.h26")}
          </p>
          <p className="p-3 hover:border-2 hover:border-[#F4F7FB] rounded-xl mb-3">
            {t("section17.h27")}
          </p>
          <p className="p-3 hover:border-2 hover:border-[#F4F7FB] rounded-xl mb-3">
            {t("section17.h28")}
          </p>
          <p className="p-3 hover:border-2 hover:border-[#F4F7FB] rounded-xl mb-3">
            {t("section17.h29")}
          </p>
          <p className="p-3 hover:border-2 hover:border-[#F4F7FB] rounded-xl mb-3">
            {t("section17.h30")}
          </p>
          <div className="">
            <h1 className="text-xl mb-10">{t("section17.h31")}</h1>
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
                  <input type="checkbox" className="mr-2" /> от
                  -10 до -12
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

              <h1 className="text-lg mb-3 font-semibold">
                Дикая / Аквакультура
              </h1>
              <h1 className="text-lg mb-5 font-semibold">Вид разделки</h1>
              <h1 className="text-lg mb-5 font-semibold">ГОСТ / ТУ</h1>
              <h1 className="text-lg mb-5 font-semibold">Место заморозки</h1>
              <h1 className="text-lg mb-5 font-semibold">
                Морская / Пресноводная
              </h1>
              <h1 className="text-lg mb-5 font-semibold">Вид разделки</h1>
              <h1 className="text-lg mb-5 font-semibold">Наличие чешуи </h1>
              <div className="flex mt-15 items-center justify-between">
                <button className="border border-blue-950 py-3 px-5 rounded-xl">Сбросить</button>
                <button className="bg-[#FFED32] text-blue-950 py-3 px-5 rounded-xl">Сбросить</button>
              </div>
            </div>
          </div>
        </div>
        <div className="right md:w-[80%] text-[#203686] font-bold">
          <h1 className="md:text-5xl text-2xl mb-3">{t("section18.h1")}</h1>
          <Button className="mb-5 md:w-auto w-full">Филе кеты</Button>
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

      {/* add Modal */}
      <Modal
        title="Add Modal"
        closable={{ "aria-label": "Custom Close Button" }}
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
        footer={null}
      >
        <form className="flex flex-col gap-5" onSubmit={(e) => addUser(e)}>
          <Input name="inpName" placeholder="Name:" />
          <Input name="inpDesc" placeholder="Description:" />
          <input multiple name="inpImg" type="file" />
          <button
            type="submit"
            className="py-1.5 bg-blue-600 text-white rounded-xl w-full"
          >
            Save
          </button>{" "}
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
        <input
          type="text"
          className="w-full mt-3 py-2 border mb-3 px-5 rounded-xl"
          value={inpDescE}
          onChange={(e) => setInpDescE(e.target.value)}
          placeholder="Description:"
        />
        <button
          onClick={editUser}
          className="py-1.5 bg-blue-600 text-white rounded-xl w-full"
        >
          Save
        </button>
      </Modal>
      {/* add image */}
      <Modal
        title="Image Modal"
        closable={{ "aria-label": "Custom Close Button" }}
        open={isModalOpenImage}
        onCancel={handleCancelImage}
        footer={null}
      >
        <form onSubmit={(e) => addImage(e)}>
          <input multiple type="file" name="inpAddImage" />
          <button type="submit">Save</button>
        </form>
      </Modal>
    </div>
  );
};

export default Products;
