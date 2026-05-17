import { Button, Input, Modal } from "antd";
import axios from "axios";
import React, { useCallback, useEffect, useState } from "react";

let url = "http://37.27.29.18:8001/api/to-dos";
let urlImage = "http://37.27.29.18:8001/images";
let urlCheck = "http://37.27.29.18:8001/completed";

const Swager = () => {
  let [users, setUsers] = useState([]);

  async function get() {
    try {
      const { data } = await axios.get(url);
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

  // info

  const [isModalOpenInfo, setIsModalOpenInfo] = useState(false);

  let [infoUser, setInfoUser] = useState({});

  const showModalInfo = () => {
    setIsModalOpenInfo(true);
  };

  const handleOkInfo = () => {
    setIsModalOpenInfo(false);
  };

  const handleCancelInfo = () => {
    setIsModalOpenInfo(false);
  };

  let getInfo = useCallback(async (id) => {
    try {
      const { data } = await axios.get(`${url}/${id}`);
      setInfoUser(data.data);
      showModalInfo();
    } catch (error) {
      console.error(error);
    }
  });

  // addImage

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
    <>
      <section className="w-[90%] m-auto mb-30">
        <h1 className="text-5xl text-center font-bold mb-18 text-[#292D32] ">
          What customers say about us
        </h1>
        <Button onClick={showModal} className="mb-10 ml-5" type="primary">
          Add New Product
        </Button>
        <div className="grid grid-cols-3 gap-10">
          {users.map((prod) => {
            return (
              <div
                key={prod.id}
                className="rounded-4xl text-center py-15 px-8 shadow shadow-[#00000026]"
              >
                <Button
                  onClick={() => {
                    setIdxImage(prod.id);
                    showModalImage();
                  }}
                  className="my-5"
                  type="primary"
                >
                  Add image
                </Button>

                {prod.images.map((img) => {
                  return (
                    <div key={img.id} className="">
                      <img
                        className="w-[83px] ml-35 h-[83px] rounded-full mb-5"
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
                <h1 className="text-xl font-bold mb-5">{prod.name}</h1>
                <p className="text-gray-800 font-bold">{prod.description}</p>
                {prod.isCompleted && (
                  <p className="font-bold m-5 text-start text-green-600">
                    Active
                  </p>
                )}
                {!prod.isCompleted && (
                  <p className="font-bold m-5 text-start text-red-600">
                    InActive
                  </p>
                )}
                <div className="flex mt-5 items-center justify-around">
                  <svg
                    onClick={() => deleteUser(prod.id)}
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
                      setIdx(prod.id);
                      setInpNameE(prod.name);
                      setInpDescE(prod.description);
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
                  <svg
                    onClick={() => getInfo(prod.id)}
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
                  <input
                    onClick={() => changeStatus(prod.id)}
                    type="checkbox"
                    className="w-5 h-5"
                  />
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
      {/* info Modal */}
      <Modal
        title="Info Modal"
        closable={{ "aria-label": "Custom Close Button" }}
        open={isModalOpenInfo}
        onOk={handleOkInfo}
        onCancel={handleCancelInfo}
        footer={null}
      >
        <h1>{infoUser?.name}</h1>
        <p>{infoUser?.description}</p>
        {infoUser?.isCompleted && (
          <p className="text-green-600 font-bold mb-5">Active</p>
        )}
        {!infoUser?.isCompleted && (
          <p className="text-red-600 font-bold mb-5">InActive</p>
        )}
        {infoUser?.images?.map((img) => {
          return (
            <div>
              <img src={`${urlImage}/${img.imageName}`} alt="" />
            </div>
          );
        })}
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
    </>
  );
};

export default Swager;
