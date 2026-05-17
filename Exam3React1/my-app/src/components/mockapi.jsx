import { Button, Input, Modal } from "antd";
import axios from "axios";
import React, { useEffect, useState } from "react";

let url = "https://6992e8498f29113acd3f4c38.mockapi.io/Apireact";

const Mockapi = () => {
  //get

  let [users, setUsers] = useState([]);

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
        name: e.target["InpName"].value,
        price: e.target["InpPrice"].value,
        avatar: e.target["InpImg"].value,
      });
      e.target.reset();
      get();
      handleCancel();
    } catch (error) {
      console.error(error);
    }
  }

  // edit

  const [isModalOpenE, setIsModalOpenE] = useState(false);
  let [inpNameE, setInpNameE] = useState("");
  let [inpPriceE, setInpPriceE] = useState("");
  let [inpImgE, setInpImgE] = useState("");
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

  async function editUser(e) {
    e.preventDefault();
    try {
      await axios.put(`${url}/${idx}`, {
        name: inpNameE,
        price: inpPriceE,
        avatar: inpImgE,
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
      const { data } = await axios.get(`${url}?name=${value}`);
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
    <div>
      <section className="w-[90%] m-auto mb-25">
        <h1 className="text-5xl font-bold text-[#292D32] text-center mb-16">
          Upcoming Offers
        </h1>
        <div className="flex items-center justify-between ">
          <input
            onChange={(e) => {
              searchUser(e.target.value);
            }}
            className="border py-2 px-3 rounded-xl"
            type="text"
            placeholder="Search"
          />
          <select
            onChange={(e) => selectByStatus(e.target.value)}
            className="border py-2 px-3 rounded-xl"
            name=""
          >
            <option value="">All</option>
            <option value="true">Chill</option>
            <option value="false">Relax</option>
          </select>
          <Button onClick={showModal} className="mb-10" type="primary">
            Add New Product
          </Button>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {users.map((prod) => {
            return (
              <div className="rounded-4xl text-center shadow-xl p-8">
                <h1 className="text-[#292D32] text-2xl font-bold mb-6">
                  {prod.name}
                </h1>
                <img
                  className="w-full m-auto h-64 rounded-[40px] mb-6"
                  src={prod.avatar}
                  alt=""
                />
                <div className="flex mb-6 justify-around items-center ">
                  {prod.status && (
                    <p className="text-[14px] font-bold text-green-600">
                      Chill
                    </p>
                  )}
                  {!prod.status && (
                    <p className="text-[14px] font-bold text-red-600">Relax</p>
                  )}
                  <p className="text-[#00000080] font-bold text-[14px]">
                    2 Days, 1 Nights
                  </p>
                  <p className="text-[#00000080] font-bold text-[14px]">
                    20.5.2023
                  </p>
                </div>
                <div className="flex justify-around items-center">
                  <h1 className="text-[#292D32] font-bold text-xl">
                    {prod.price}${" "}
                    <span className="text-gray-400 ">/ Person</span>
                  </h1>
                  <Button
                    onClick={() => deleteUser(prod.id)}
                    style={{ backgroundColor: "red", color: "white" }}
                  >
                    Delete
                  </Button>
                  <Button
                    type="primary"
                    onClick={() => {
                      showModalE();
                      setIdx(prod.id);
                      setInpNameE(prod.name);
                      setInpPriceE(prod.price);
                      setInpImgE(prod.avatar);
                    }}
                  >
                    Edit
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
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
        <form onSubmit={(e) => addUser(e)} className="flex flex-col gap-5">
          <Input name="InpName" placeholder="Name" />
          <Input name="InpPrice" placeholder="Price" />
          <Input name="InpImg" placeholder="Img:" />
          <button
            type="submit"
            className="bg-blue-600 text-white w-full py-1.5 rounded-xl"
          >
            Save
          </button>
        </form>
      </Modal>
      {/* edit Modal */}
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
          value={inpPriceE}
          onChange={(e) => setInpPriceE(e.target.value)}
          placeholder="Price:"
        />
        <input
          type="text"
          className="w-full mt-3 py-2 border mb-3 px-5 rounded-xl"
          value={inpImgE}
          onChange={(e) => setInpImgE(e.target.value)}
          placeholder="Img:"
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

export default Mockapi;
