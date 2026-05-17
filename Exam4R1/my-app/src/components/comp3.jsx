import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import axios from "axios";
import { Button, Input, Modal } from "antd";

let url = "https://6992e8498f29113acd3f4c38.mockapi.io/Apireact";

const Comp3 = () => {
  const { t, i18n } = useTranslation();
  function TranslateClick(lang) {
    i18n.changeLanguage(lang);
  }

  let [users, setUsers] = useState([]);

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
        name: e.target["name"].value,
        image: e.target["image"].value,
        description: e.target["description"].value,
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

  let [inpName, setInpName] = useState("");
  let [inpImage, setInpImage] = useState("");
  let [inpDesc, setInpDesc] = useState("");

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
        name: inpName,
        image: inpImage,
        description: inpDesc,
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
            <div className="shadow-2xl rounded-3xl" key={e.id}>
              <img className="w-full h-70 rounded-2xl" src={e.image} alt="" />
              <div className="p-5">
                <h1 className="text-[#203686] font-bold mb-3 text-xl">
                  {e.name}
                </h1>
                <p className="text-gray-600 mb-3 font-bold">
                  {e.description.slice(0, 20) + "..."}
                </p>
                <div className="flex items-center justify-end gap-10 mt-5">
                  {e.status && (
                    <p className="text-green-600 font-bold">Active</p>
                  )}
                  {!e.status && (
                    <p className="text-red-600 font-bold">InActive</p>
                  )}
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
                      setInpName(e.name);
                      setInpImage(e.image);
                      setIdx(e.id);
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
            </div>
          );
        })}
      </div>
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
          <Input type="text" placeholder="Product Name" name="name" />
          <Input type="text" placeholder="Product Image URL" name="image" />
          <Input
            type="text"
            placeholder="Product Description"
            name="description"
          />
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
            name="name"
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
          <input
            className="border outline-none py-2 px-3 rounded-xl"
            type="text"
            value={inpDesc}
            placeholder="Product Description"
            name="description"
            onChange={(e) => setInpDesc(e.target.value)}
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

export default Comp3;
