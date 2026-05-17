import React, { useEffect, useState } from "react";
import axios from "axios";
import { Button, Input, Modal, Switch } from "antd";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

let api = "http://37.27.29.18:8001/api/to-dos";
let apiImg = "http://37.27.29.18:8001/images";

let apiCheck = "http://37.27.29.18:8001/completed";

const App = () => {
  //get

  const [users, setUsers] = useState([]);

  async function getUsers() {
    try {
      const { data } = await axios.get(api);
      setUsers(data.data);
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    getUsers();
  }, []);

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
    let formData = new FormData();
    formData.append("Name", e.target["inpName"].value);
    formData.append("Description", e.target["inpDesc"].value);
    let file = e.target["inpImg"].files;
    for (let i = 0; i < file.length; i++) {
      formData.append("Images", file[i]);
    }
    try {
      await axios.post(api, formData);
      getUsers();
      e.target.reset();
      handleCancel();
    } catch (error) {
      console.error(error);
    }
  }

  // delete

  async function deleteUser(id) {
    try {
      await axios.delete(`${api}?id=${id}`);
      getUsers();
    } catch (error) {
      console.error(error);
    }
  }

  // edit

  const [isModalOpenE, setIsModalOpenE] = useState(false);

  let [inpNameE, setInpNameE] = useState("");
  let [inpDescE, setInpDescE] = useState("");

  let [idx, setidx] = useState(null);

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
      await axios.put(api, {
        id: idx,
        name: inpNameE,
        description: inpDescE,
      });
      getUsers();
      handleCancelE();
      setInpNameE("");
      setInpDescE("");
    } catch (error) {
      console.error(error);
    }
  }

  // checkbox

  async function changeStatus(idcheck) {
    try {
      await axios.put(`${apiCheck}?id=${idcheck}`);
      getUsers();
    } catch (error) {
      console.error(error);
    }
  }

  // deleteImage

  async function deleteImage(idimage) {
    try {
      await axios.delete(`${api}/images/${idimage}`);
      getUsers();
    } catch (error) {
      console.error(error);
    }
  }

  // addImage

  const [isModalOpenAddImage, setIsModalOpenAddImage] = useState(false);

  let [idxImage, setIdxImage] = useState(null);

  const showModalAddImage = () => {
    setIsModalOpenAddImage(true);
  };

  const handleOkAddImage = () => {
    setIsModalOpenAddImage(false);
  };

  const handleCancelAddImage = () => {
    setIsModalOpenAddImage(false);
  };

  async function addImage(e) {
    e.preventDefault();
    let formDataIMage = new FormData();
    let fileImage = e.target["inpAddImage"].files;
    for (let i = 0; i < fileImage.length; i++) {
      formDataIMage.append("Images", fileImage[i]);
    }
    try {
      await axios.post(`${api}/${idxImage}/images`, formDataIMage);
      getUsers();
      handleCancelAddImage();
    } catch (error) {
      console.error(error);
    }
  }

  // info

  let [infoUser, setInfoUser] = useState({});

  const [isModalOpenInfo, setIsModalOpenInfo] = useState(false);

  const showModalInfo = () => {
    setIsModalOpenInfo(true);
  };

  const handleOkInfo = () => {
    setIsModalOpenInfo(false);
  };

  const handleCancelInfo = () => {
    setIsModalOpenInfo(false);
  };

  async function getInfo(id) {
    try {
      const { data } = await axios.get(`${api}/${id}`);
      setInfoUser(data.data);
      showModalInfo();
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div style={{ padding: "20px", background: "#f5f5f5" }}>
      <Button
        type="primary"
        onClick={showModal}
        style={{ marginBottom: "20px" }}
      >
        Add New
      </Button>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "20px",
        }}
        >
        {users.map((user) => (
          <div
            key={user.id}
            style={{
              background: "#fff",
              borderRadius: "12px",
              padding: "15px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              overflow: "hidden",
            }}
          >
            <div style={{ width: "100%", overflow: "hidden" }}>
              <Swiper
                modules={[Pagination]}
                pagination={{ clickable: true }}
                spaceBetween={10}
                slidesPerView={1}
                style={{ width: "100%" }}
              >
                {user.images.map((img) => (
                  <SwiperSlide key={img.id}>
                    <img
                      src={`${apiImg}/${img.imageName}`}
                      alt=""
                      style={{
                        width: "100%",
                        height: "150px",
                        objectFit: "cover",
                        borderRadius: "8px",
                      }}
                    />
                    <Button
                      onClick={() => deleteImage(img.id)}
                      danger
                      size="small"
                    >
                      DlImg
                    </Button>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>

            <div style={{ marginTop: "8px", display: "flex", gap: "5px" }}>
              <Button
                onClick={() => {
                  showModalAddImage();
                  setIdxImage(user.id);
                }}
                size="small"
                type="primary"
              >
                AddImg
              </Button>
            </div>

            <h3 style={{ marginTop: "10px" }}>{user.name}</h3>
            <p style={{ color: "#555" }}>{user.description}</p>

            <p
              style={{
                color: user.isCompleted ? "green" : "red",
                fontWeight: "bold",
              }}
            >
              {user.isCompleted ? "Active" : "Inactive"}
            </p>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginTop: "10px",
              }}
            >
              <Button danger onClick={() => deleteUser(user.id)}>
                Delete
              </Button>

              <Button onClick={() => getInfo(user.id)}>info</Button>

              <Button
                type="primary"
                onClick={() => {
                  showModalE();
                  setidx(user.id);
                  setInpNameE(user.name);
                  setInpDescE(user.description);
                }}
              >
                Edit
              </Button>
              <Switch
                onClick={() => changeStatus(user.id)}
                defaultChecked={user.isCompleted}
              />
            </div>
          </div>
        ))}
      </div>

      <Modal
        title="Add Modal"
        closable={{ "aria-label": "Custom Close Button" }}
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
        footer={null}
      >
        <form onSubmit={(e) => addUser(e)} className="flex flex-col gap-5">
          <Input name="inpName" placeholder="Name:" />
          <Input name="inpDesc" placeholder="Description:" />
          <input name="inpImg" multiple type="file" /> <br />
          <button
            type="submit"
            className="w-full mb-3 bg-blue-700 text-white py-2 rounded-xl"
          >
            Save
          </button>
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
        <Input
          onChange={(e) => setInpNameE(e.target.value)}
          value={inpNameE}
          name="inpNameE"
          placeholder="Name:"
        />
        <Input
          onChange={(e) => setInpDescE(e.target.value)}
          value={inpDescE}
          name="inpDescE"
          placeholder="Description:"
        />
        <button
          onClick={editUser}
          className="w-full mb-3 bg-blue-700 text-white py-2 rounded-xl"
        >
          Save
        </button>
      </Modal>

      <Modal
        title="Add image"
        closable={{ "aria-label": "Custom Close Button" }}
        open={isModalOpenAddImage}
        onOk={handleOkAddImage}
        onCancel={handleCancelAddImage}
        footer={null}
      >
        <form onSubmit={(e) => addImage(e)} className="flex flex-col gap-5">
          <input type="file" multiple name="inpAddImage" />
          <button
            type="submit"
            className="w-full py-2 rounded-xl bg-blue-600 text-white"
          >
            Save
          </button>
        </form>
      </Modal>

      <Modal
        title="Info Modal"
        closable={{ "aria-label": "Custom Close Button" }}
        open={isModalOpenInfo}
        onOk={handleOkInfo}
        onCancel={handleCancelInfo}
        footer={null}
      >
        <h1>{infoUser?.name}</h1>
        <h1>{infoUser?.description}</h1>
        <p
          style={{
            color: infoUser?.isCompleted ? "green" : "red",
            fontWeight: "bold",
            marginTop: "10px",
          }}
        >
          {infoUser?.isCompleted ? "Active" : "Inactive"}
        </p>
        <div className="grid grid-cols-3 gap-5">
          {infoUser?.images?.map((img) => {
            return (
              <div key={img.id}>
                <img
                  className="rounded-2x"
                  src={`${apiImg}/${img.imageName}`}
                  alt=""
                />
              </div>
            );
          })}
        </div>
      </Modal>
    </div>
  );
};

export default App;
