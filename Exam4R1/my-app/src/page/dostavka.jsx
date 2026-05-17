import React, { use, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import axios from "axios";
import { Button, Input, Modal } from "antd";

import image5 from "../assets/Frame 53024.svg";
import image6 from "../assets/image copy 39.png";
import image7 from "../assets/Frame 53024 (1).svg";
import image8 from "../assets/Frame 53024 (4).svg";
import image9 from "../assets/Frame 53024.png";
import Comp4 from "../components/comp4";
import Comp6 from "../components/comp6";
import Comp2 from "../components/comp2";

let url = "http://localhost:3000/features";

const Dostavka = () => {
  const { t, i18n } = useTranslation();
  function TranslateClick(lang) {
    i18n.changeLanguage(lang);
  }

  let [users, setUsers] = useState([]);

  // get

  async function get() {
    try {
      let { data } = await axios.get(url);
      setUsers(data);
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
      await axios.delete(`${url}/${id}`);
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

  async function addUser(e) {
    e.preventDefault();
    try {
      await axios.post(url, {
        title: e.target["title"].value,
        image: e.target["image"].value,
      });
      get();
      handleCancel();
    } catch (error) {
      console.error(error);
    }
  }
  // edit

  const [isModalOpenE, setIsModalOpenE] = useState(false);

  let [inpName, setInpName] = useState("");
  let [inpImage, setInpImage] = useState("");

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
      await axios.put(`${url}/${idx}`, {
        id: idx,
        title: inpName,
        image: inpImage,
      });
      get();
      handleCancelE();
    } catch (error) {
      console.error(error);
    }
  }

  // search
  async function searchUser(value) {
    try {
      const { data } = await axios.get(`${url}?title=${value}`);
      setUsers(data);
    } catch (error) {
      console.error(error);
    }
  }

  // select

  async function selectByStatus(value) {
    try {
      const { data } = await axios.get(`${url}?status=${value}`);
      setUsers(data);
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div className="mt-8">
      <div className="w-[80%] m-auto">
        <h1 className="text-[#203686] font-bold mb-5 text-5xl">
          {t("section9.h1")}
        </h1>
        <div className="md:flex justify-center items-center mb-10 gap-5">
          <p className="text-[#203686] w-85  font-semibold ">
            {t("section9.h2")}
          </p>
          <p className="text-[#203686] w-85  font-semibold ">
            {t("section9.h3")}
          </p>
        </div>
      </div>
      <section className="w-[80%] m-auto mb-20">
        <div className="flex md:flex-row flex-col gap-5 items-center mb-5 justify-between">
          <select
            onChange={(e) => selectByStatus(e.target.value)}
            className="py-2.5 px-4 border border-gray-200 shadow-2xl rounded-xl w-80 outline-none text-gray-700"
          >
            <option value="">All</option>
            <option value="true">Active</option>
            <option value="false">InActive</option>
          </select>
          <input
            onChange={(e) => {
              searchUser(e.target.value);
            }}
            type="search"
            placeholder="Search"
            className="border shadow-2xl outline-none border-gray-300 rounded-xl text-gray-600 px-4 py-2.5 w-80"
          />
          <Button
            type="primary"
            onClick={showModal}
            className="mb-5 md:w-auto w-full"
          >
            Add New Product
          </Button>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {users.map((e) => {
            return (
              <div className="shadow rounded-xl">
                <img className="w-full h-60 mb-2.5" src={e.image} alt="" />
                <div className="p-4">
                  <h1 className="text-[#203686] mb-3 font-bold text-xl">
                    {e.title}
                  </h1>
                  <div className="flex justify-end gap-8 items-center">
                    {e.status && (
                      <p className="font-bold text-xl text-green-600">Active</p>
                    )}
                    {!e.status && (
                      <p className="font-bold text-xl text-red-600">InActive</p>
                    )}
                    <svg
                      onClick={() => deleteUser(e.id)}
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox=""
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
                        setInpName(e.title);
                        setInpImage(e.image);
                        setIdx(e.id);
                        showModalE();
                      }}
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0"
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
              </div>
            );
          })}
        </div>
      </section>

      <section className="w-[80%] m-auto mb-22">
        <h1 className="md:text-5xl text-xl w-80 mb-10 md:w-175 text-[#203686] font-bold ">
          {t("section10.h1")}
        </h1>
        <div className="shadow-2xl p-5 md:p-10  mb-10 rounded-2xl">
          <div className="md:flex items-start gap-5">
            <img src={image5} alt="" />
            <div className="">
              <h1 className="text-[#203686] font-semibold md:font-bold mb-2.5">
                {t("section10.h2")}
              </h1>
              <p className="text-[#70798E] font-semibold md:w-110">
                {t("section10.h3")}
              </p>
            </div>
          </div>
        </div>
        <div className="shadow-2xl md:inline hidden p-10 mb-10 rounded-2xl">
          <div className="md:flex items-start gap-8">
            <img className="w-7" src={image6} alt="" />
            <div className="">
              <h1 className="text-[#203686] md:text-xl font-bold mb-2.5">
                {t("section10.h4")}
              </h1>
              <div className="flex items-center gap-8">
                <div className="">
                  <p className="text-[#70798E] mb-8 font-semibold md:w-110">
                    {t("section11.h1")}
                  </p>
                  <p className="text-[#70798E] mb-8 font-semibold md:w-110">
                    {t("section11.h2")}
                  </p>
                  <p className="text-[#70798E] mb-8 font-semibold md:w-110">
                    {t("section11.h5")}
                  </p>
                </div>
                <div className="">
                  <p className="text-[#70798E] mb-4 font-semibold md:w-110">
                    {t("section12.h1")}
                  </p>
                  <p className="text-[#70798E] mb-4 font-semibold md:w-110">
                    {t("section12.h2")}
                  </p>
                  <p className="text-[#70798E] mb-4 font-semibold md:w-110">
                    {t("section12.h4")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="shadow-2xl p-10 mb-10 rounded-2xl">
          <div className="md:flex items-start gap-5">
            <img src={image7} alt="" />
            <div className="">
              <h1 className="text-[#203686] text-xl font-bold mb-2.5">
                {t("section13.h1")}
              </h1>
              <p className="text-[#70798E] font-semibold md:w-110">
                {t("section10.h3")}
              </p>
            </div>
          </div>
        </div>
        <div className="shadow-2xl p-10  mb-10 rounded-2xl">
          <div className="md:flex items-start gap-5">
            <img src={image8} alt="" />
            <div className="">
              <h1 className="text-[#203686] text-xl font-bold mb-2.5">
                {t("section13.h2")}
              </h1>
              <p className="text-[#70798E] font-semibold md:w-110">
                {t("section10.h3")}
              </p>
            </div>
          </div>
        </div>
        <div className="shadow-2xl p-10  mb-10 rounded-2xl">
          <div className="md:flex items-start gap-5">
            <img src={image9} alt="" />
            <div className="">
              <h1 className="text-[#203686] text-xl font-bold mb-2.5">
                {t("section13.h4")}
              </h1>
              <p className="text-[#70798E] font-semibold md:w-110">
                {t("section10.h3")}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-20">
        <Comp2 />
      </section>

      <section className="w-[80%] m-auto mb-25">
        <Comp4 />
      </section>

      <section className="w-[80%] m-auto mb-20">
        <Comp6 />
      </section>

      {/* add modal */}

      <Modal
        title="Add Modal"
        closable={{ "aria-label": "Custom Close Button" }}
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
        footer={null}
      >
        <form className="flex flex-col gap-5" onSubmit={addUser}>
          <Input type="text" placeholder="Product Name" name="title" />
          <Input type="text" placeholder="Product Image URL" name="image" />
          <button
            className="bg-blue-600 text-white py-2 rounded-xl"
            type="submit"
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
        <div className="flex flex-col gap-5">
          <input
            type="text"
            className="border outline-none py-2 px-3 rounded-xl"
            value={inpName}
            placeholder="Product Name"
            name="title"
            onChange={(e) => setInpName(e.target.value)}
          />
          <input
            className="border outline-none py-2 px-3 rounded-xl"
            type="text"
            value={inpImage}
            placeholder="Product Image URL"
            name="image"
            onChange={(e) => setInpImage(e.target.value)}
          />
          <button
            className="bg-blue-600 text-white py-2 rounded-xl"
            onClick={editUser}
          >
            Save
          </button>
        </div>
      </Modal>
    </div>
  );
};

export default Dostavka;
