import axios from "axios";
import React, { use, useEffect, useState } from "react";

import { Button, Input, Modal } from "antd";

import image from "./assets/photo-1602028915047-37269d1a73f7 1.png";
import backImage from "./assets/crop-0-0-924-693-0-thumbnail_IMG_5724 1.png";

import logo from "./assets/download 1.png";
import cart from "./assets/Cart.png";

import deleteUser from "./assets/images 2 (2).png";
import editUsers from "./assets/687044-200 2.png";
let url = "http://localhost:3000/users";

const App = () => {
  let [users, setUsers] = useState([]);

  //get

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

  //delete

  async function deleteUsers(id) {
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
        name: e.target["InpName"].value,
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

  //edit

  const [isModalOpenE, setIsModalOpenE] = useState(false);

  const showModalE = () => {
    setIsModalOpenE(true);
  };

  const handleOkE = () => {
    setIsModalOpenE(false);
  };

  const handleCancelE = () => {
    setIsModalOpenE(false);
  };

  let [inpName, setInpName] = useState("");
  let [inpImg, setInpImg] = useState("");
  let [inpPrice, setInpPrice] = useState("");
  let [selectStatus, setSelectStatus] = useState("");

  let [idx, setIdx] = useState(null);

  async function editUser() {
    try {
      await axios.put(`${url}/${idx}`, {
        name: inpName,
        avatar: inpImg,
        price: inpPrice,
        status: selectStatus == "active",
      });
      get();
      handleCancelE();
    } catch (error) {
      console.error(error);
    }
  }

  // search

  let [serach, setSearch] = useState("");

  //select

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
      <div className="flex justify-between my-5 w-[90%] m-auto items-center">
        <img className="w-30 h-10" src={logo} alt="" />
        <div className="flex items-center gap-5">
          <p>Home</p>
          <p>Company</p>
          <p>Catalogue</p>
          <p>Infrastructure</p>
          <p>Project</p>
          <p>Blog</p>
          <p>Media</p>
          <p>Contact us</p>
        </div>
        <div className="flex items-center gap-10">
          <Input placeholder="Search..." />;
          <img src={cart} alt="" />
        </div>
      </div>

      <section>
        <div
          className="bg-[] pt-25 h-[90vh] pl-28 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${backImage})` }}
        >
          <h1 className="text-[#D5432F] text-9xl font-bold mb-8">
            Love On the <br />
            <span className="text-black">Rocks</span>
          </h1>
          <button className="bg-[#FAB31C] p-6 text-4xl font-semibold rounded-xs text-black ">
            learn more
          </button>
        </div>
      </section>

      <section className="bg-[#526366] pt-10 text-white text-center">
        <h1 className="text-5xl font-bold mb-10">Natural Stone</h1>
        <p className="w-[60%] text-2xl pb-15 m-auto">
          Natural stone is a creation of nature. Like so many natural
          formations, every piece is unique and matchless. Within each piece of
          stone also lies the history of one particular place on our planet.
          Today’s limestone floor, for instance, was once a mass of tiny sea
          creatures, then an ancient seabed, and—after millions of years of
          uplift—a mountainside where the limestone was discovered.
        </p>
      </section>

      <section className="">
        <div className="flex items-center justify-between w-[90%] m-auto">
          <Button type="primary" onClick={showModal}>
            Add New Product
          </Button>
          <input
            onChange={(e) => setSearch(e.target.value)}
            type="serach"
            className="border py-2 px-5 rounded-xl"
            placeholder="Search..."
          />
          <select
            className="border m-10 py-4 px-8 font-bold rounded-xl"
            name="changeStatus"
            onChange={(e) => setselect(e.target.value)}
          >
            <option value="">All</option>
            <option value="true">Active</option>
            <option value="false">InActive</option>
          </select>
        </div>
      </section>

      <section className="w-[90%] m-auto mb-20 grid grid-cols-3 gap-8">
        {users
          .filter((e) => e.name.toLowerCase().includes(serach.toLowerCase()))
          .filter((e) => e.status.toString().includes(select))
          .map((prod) => {
            return (
              <div key={prod.id} className="p-4 rounded-xl">
                <h1 className="text-xl mb-5 font-bold">{prod.name}</h1>
                <img
                  className="w-full h-60 rounded-lg"
                  src={prod.avatar}
                  alt=""
                />
                <div className="flex w-[90%] m-auto justify-between mt-3">
                  <p className="text-xl font-bold">${prod.price}</p>
                  <p
                    className={`${prod.status ? "text-green-700 bg-green-300 px-5 rounded-xl py-2" : "text-red-500 bg-red-400  px-5 rounded-xl py-2"}`}>
                    {prod.status ? "Active" : "Inactive"}
                  </p>
                </div>
                <div className="flex justify-start ml-5 mb-5 gap-8 mt-5">
                  <img
                    onClick={() => deleteUsers(prod.id)}
                    src={deleteUser}
                    alt=""
                  />
                  <input
                    onClick={() => editStatus(prod.id)}
                    className="w-6 h-6"
                    type="checkbox"
                  />
                  <img
                    onClick={() => {
                      showModalE();
                      setIdx(prod.id);
                      setInpName(prod.name);
                      setInpImg(prod.avatar);
                      setInpPrice(prod.price);
                      setSelectStatus(prod.status ? "active" : "inactive");
                    }}
                    src={editUsers}
                    alt=""
                  />
                </div>
              </div>
            );
          })}
      </section>

      <section className="bg-[#3E3E3E] text-white p-20">
        <div className="w-[90%] m-auto">
          <h1 className="text-6xl font-bold mb-15">
            {" "}
            2023’s Plays a Major Role in Natural Stone
          </h1>
          <div className="flex items-center justify-between">
            <p className="bg-[#8F0303] relative left-25 text-white py-20 text-2xl px-10">
              Kitchen designers, along with experts including HGTV and House
              Beautiful, have weighed in on the top kitchen trends for 2023. And
              it comes as no surprise that natural stone is playing a bit part
              in today’s trending design concepts.
            </p>
            <img className="w-[70%]" src={image} alt="" />
          </div>
        </div>
      </section>

      {/* Modal of add */}

      <Modal
        title="Add New User"
        closable={{ "aria-label": "Custom Close Button" }}
        open={isModalOpen}
        onCancel={handleCancel}
        onOk={handleOk}
      
      >
        <form onSubmit={(e) => addUser(e)}>
          <input type="text" placeholder="name:" name="InpName" />
          <input type="text" placeholder="Img: " name="inpImg" />
          <input type="number" placeholder="price: " name="inpPrice" />
          <select name="selectStatus">
            <option value="active">Active</option>
            <option value="inactive">InActive</option>
          </select>
          <button type="submit">Save</button>
        </form>
      </Modal>

      {/* Modal of add */}

      <Modal
        title="Edit User"
        closable={{ "aria-label": "Custom Close Button" }}
        open={isModalOpenE}
        onCancel={handleCancelE}
        onOk={handleOkE}
        footer={null}
      >
        <input
          type="text"
          value={inpName}
          placeholder="name:"
          onChange={(e) => setInpName(e.target.value)}
        />
        <input
          type="text"
          value={inpImg}
          placeholder="Img"
          onChange={(e) => setInpImg(e.target.value)}
        />
        <input
          type="text"
          value={inpPrice}
          placeholder="Price"
          onChange={(e) => setInpPrice(e.target.value)}
        />
        <select
          value={selectStatus}
          onChange={(e) => setSelectStatus(e.target.value)}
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
