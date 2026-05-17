import React, { useEffect, useState } from "react";
import "./App.css";
import logoImage from "./assets/image.png";
import vasa from "./assets/image - 2026-02-18T141609.132.png";
import logo2 from "./assets/image copy.png";

import axios from "axios";

import { Button, Input, Modal } from "antd";

let url = "http://localhost:3000/users";

const App = () => {
  let [users, setUsers] = useState([]);

  // get

  async function get() {
    try {
      const { data } = await axios.get(url);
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
        name: e.target["inpName"].value,
        avatar: e.target["inpImg"].value,
        price: e.target["inpPrice"].value,
        status: e.target["selectStatus"].value == "active",
      });
      e.target.reset();
      get();
      handleCancel();
    } catch (error) {
      console.error(error);
    }
  }

  //  edit

  const [isModalOpenE, setIsModalOpenE] = useState(false);

  let [inpNameE, setInpName] = useState("");
  let [inpImgE, setInpImg] = useState("");
  let [inpPriceE, setInpPrice] = useState("");
  let [selectStatusE, setselectStatusE] = useState("active");
  let [idx, setIdx] = useState("");

  const showModalE = () => {
    setIsModalOpenE(true);
  };

  const handleOkE = () => {
    setIsModalOpenE(false);
  };

  const handleCancelE = () => {
    setIsModalOpenE(false);
  };

  async function editUser() {
    try {
      await axios.put(`${url}/${idx}`, {
        name: inpNameE,
        avatar: inpImgE,
        price: inpPriceE,
        status: selectStatusE == "active",
      });
      get();
      handleCancelE();
    } catch (error) {
      console.error(error);
    }
  }

  // search

  let [search, setSearch] = useState("");

  // select

  let [select, setselect] = useState("");

  //checkbox

  function editStatus(id) {
    setUsers(
      (users = users.map((e) => {
        if (e.id == id) {
          return {
            ...e,
            status: !e.status,
          };
        }
        return e;
      })),
    );
  }

  return (
    <>
      <header className="">
        <div className="w-[90%] flex items-center justify-between m-auto py-5">
          <img src={logoImage} alt="" />
          <p className="text-xl font-bold">Home</p>
          <p className="text-xl font-bold">About</p>
          <p className="text-xl font-bold">Shop</p>
          <p className="text-xl font-bold">Contact</p>
          <p className="text-xl font-bold">Cart</p>
        </div>
      </header>

      <section className="backImage pt-30">
        <div className=" flex justify-between w-[90%] m-auto items-center ">
          <div className="">
            <p className="text-[#D77474] font-bold mb-3">Pompeo POttery</p>
            <h1 className="text-[#000000] font-bold text-5xl mb-4">
              Unique Porcelain <br /> Stone Collection
            </h1>
            <p className="text-[#6C6C6C] font-bold mb-14">
              Unique & modern pottery made by our master in porcelain & stones
            </p>
            <button className="bg-[#AC1313] text-white text-xs font-bold py-5 px-8">
              Shop Collection
            </button>
          </div>
          <img className="w-[784px] h-[445px]" src={vasa} alt="" />
        </div>
      </section>

      <section className="text-center">
        <p className="text-[#D77474] font-bold mb-5">Our online store</p>
        <div className="flex mb-15 mr-80 items-center gap-30 justify-end">
          <select onChange={(e) => setselect(e.target.value)}>
            <option value="">All</option>
            <option value="true">Active</option>
            <option value="false">InActive</option>
          </select>
          <input
            className="border py-3 px-5 rounded-2xl"
            placeholder="Search"
            type="search"
            onChange={(e) => setSearch(e.target.value)}
          />
          <h1 className="text-[#000000] font-bold text-4xl">
            Pottery Collection
          </h1>
          <Button type="primary" onClick={showModal}>
            Add User
          </Button>
        </div>
        <div className="grid w-[90%] mb-15 m-auto grid-cols-3 gap-10">
          {users
            .filter((el) =>
              el.name.toLowerCase().includes(search.toLowerCase()),
            )
            .filter((el) => el.status.toString().includes(select))
            .map((prod) => {
              return (
                <div key={prod.id} className="shadow rounded-2xl">
                  <img
                    className="w-full rounded-2xl h-120 mb-5"
                    src={prod.avatar}
                    alt=""
                  />
                  <div className="flex justify-between">
                    <div className="text-start py-5 px-8">
                      <p className="text-[#6C6C6C] font-bold mb-2">
                        {prod.name}
                      </p>
                      <div className="flex items-center gap-5">
                        <h1 className="text-[#000000] font-bold text-xl">
                          $ {prod.price}
                        </h1>
                        {prod.status && (
                          <p className="text-green-500 font-bold">Active</p>
                        )}
                        {!prod.status && (
                          <p className="text-red-500 font-bold">InActive</p>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-5">
                      <svg
                        onClick={() => {
                          showModalE();
                          setIdx(prod.id);
                          setInpImg(prod.avatar);
                          setInpName(prod.name);
                          setInpPrice(prod.price);
                          setselectStatusE(prod.status ? "active" : "inactive");
                        }}
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke-width="1.5"
                        stroke="currentColor"
                        style={{ width: "30px", color: "orange" }}
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10"
                        />
                      </svg>
                      <svg
                        onClick={() => deleteUser(prod.id)}
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke-width="1.5"
                        stroke="currentColor"
                        style={{ width: "30px", color: "red" }}
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
                        />
                      </svg>
                      <input
                        type="checkbox"
                        onClick={() => editStatus(prod.id)}
                        className="w-6 h-6 mr-5"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
        </div>
      </section>

      <section className="text-center">
        <img className="ml-170 mb-5" src={logo2} alt="" />
        <p className="text-[#6C6C6C] font-bold mb-2">
          I have always striven to fix beauty in wood, stone,
        </p>
        <p className="text-[#6C6C6C] font-bold mb-10">
          glass or pottery, that has been my creed.
        </p>
        <div className="flex"></div>
      </section>

      <Modal
        title="Add Modal"
        closable={{ "aria-label": "Custom Close Button" }}
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
        footer={null}
      >
        <form onSubmit={(e) => addUser(e)}>
          <input type="text" placeholder="Name:" name="inpName" />
          <input type="text" placeholder="img:" name="inpImg" />
          <input type="text" placeholder="price:" name="inpPrice" />
          <select name="selectStatus">
            <option value="active">Active</option>
            <option value="inactive">InActive</option>
          </select>
          <button type="submit">Save</button>
        </form>
      </Modal>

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
          onChange={(e) => setInpName(e.target.value)}
          placeholder="Name:"
          value={inpNameE}
        />
        <input
          type="text"
          onChange={(e) => setInpImg(e.target.value)}
          placeholder="img:"
          value={inpImgE}
        />
        <input
          type="text"
          onChange={(e) => setInpPrice(e.target.value)}
          placeholder="price:"
          value={inpPriceE}
        />
        <select
          value={selectStatusE}
          onChange={(e) => setselectStatusE(e.target.value)}
          name="selectStatusE"
        >
          <option value="active">Active</option>
          <option value="inactive">InActive</option>
        </select>
        <button onClick={editUser}>Save</button>
      </Modal>
    </>
  );
};

export default App;
