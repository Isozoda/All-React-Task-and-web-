import React, { useEffect, useState } from "react";
import axios from "axios";
import { Button, Input, Modal } from "antd";

let url = "http://37.27.29.18:8001/api/to-dos";
let urlImage = "http://37.27.29.18:8001/images";

let urlCheck = "http://37.27.29.18:8001/completed";

const App = () => {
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

  //delete

  async function deleteUser(id) {
    try {
      await axios.delete(`${url}?id=${id}`);
      get();
    } catch (error) {
      console.error(error);
    }
  }

  // deleteImage

  async function deletImg(idImage) {
    try {
      await axios.delete(`${url}/images/${idImage}`);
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

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  async function addNewUser(e) {
    e.preventDefault();
    let addForm = new FormData();

    addForm.append("Name", e.target["inpName"].value);
    addForm.append("Description", e.target["inpDesc"].value);
    let file = e.target["inpImg"].files;
    for (let i = 0; i < file.length; i++) {
      addForm.append("Images", file[i]);
    }

    try {
      await axios.post(url, addForm);
      get();
      e.target.reset();
      handleCancel();
    } catch (error) {
      console.error(error);
    }
  }

  // adddImage

  let [idxImage, setIdxImage] = useState(null);

  async function addImage(e) {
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
  }

  const [isModalOpenImage, setIsModalOpenImage] = useState(false);

  const showModalImage = () => {
    setIsModalOpenImage(true);
  };

  const handleCancelImage = () => {
    setIsModalOpenImage(false);
  };

  // edit

  let [inpName, setInpName] = useState("");
  let [inpDesc, setInpDesc] = useState("");
  let [idx, setidx] = useState(null);

  const [isModalOpenE, setIsModalOpenE] = useState(false);

  const showModalE = () => {
    setIsModalOpenE(true);
  };

  const handleCancelE = () => {
    setIsModalOpenE(false);
  };

  async function editUser() {
    try {
      await axios.put(url, {
        id: idx,
        Name: inpName,
        Description: inpDesc,
      });
      get();
      setInpName("");
      setInpDesc("");
      handleCancelE();
    } catch (error) {
      console.error(error);
    }
  }

  // checkboxedit

  async function changeStatus(e) {
    try {
      await axios.put(`${urlCheck}/?id=${e}`);
      get();
    } catch (error) {
      console.error(error);
    }
  }

  // info

  const [isModalOpenInfo, setIsModalOpenInfo] = useState(false);

  let [infoUser, setInfouser] = useState({});

  const showModalInfo = () => {
    setIsModalOpenInfo(true);
  };

  const handleCancelInfo = () => {
    setIsModalOpenInfo(false);
  };

  async function getInfo(id) {
    try {
      const { data } = await axios.get(`${url}/${id}`);
      setInfouser(data.data);
      showModalInfo();
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <>
      <p className="text-2xl mt-10 font-bold w-[90%] m-auto mb-6">User Card</p>

      <Button type="primary" onClick={showModal} className="mb-6 ml-20">
        Add New User
      </Button>

      <div className="grid grid-cols-4 w-[90%] my-10 m-auto gap-10">
        {users.map((e) => {
          return (
            <div key={e.id} className="rounded-2xl p-8 shadow-2xl bg-white">
              <h1 className="text-2xl font-semibold">{e.name}</h1>
              <h1 className="text-gray-500 font-bold">{e.description}</h1>
              {e.isCompleted && (
                <p className="text-green-500 font-bold mb-3">Active</p>
              )}
              {!e.isCompleted && (
                <p className="text-red-600 font-bold mb-3">InActive</p>
              )}
              <Button
                type="primary"
                onClick={() => {
                  setIdxImage(e.id);
                  showModalImage();
                }}
              >
                Add Image
              </Button>

              <div className="flex flex-wrap gap-3 mb-4">
                {e.images.map((img) => {
                  return (
                    <div key={img.id} className="flex flex-col items-center">
                      <img
                        className="w-15 h-15 rounded"
                        src={`${urlImage}/${img.imageName}`}
                      />
                      <button
                        onClick={() => deletImg(img.id)}
                        className="text-xs hover:text-red-700 hover:font-bold text-red-500 mt-1"
                      >
                        DlImg
                      </button>
                    </div>
                  );
                })}
              </div>
              <div className="flex gap-3">
                <Button danger onClick={() => deleteUser(e.id)}>
                  Delete
                </Button>
                <Button
                  onClick={() => {
                    setInpName(e.name);
                    setInpDesc(e.description);
                    setidx(e.id);
                    showModalE();
                  }}
                  type="primary"
                >
                  Edit
                </Button>
                <input
                  type="checkbox"
                  onChange={() => changeStatus(e.id)}
                  className="w-7 h-7"
                />
              </div>
              <Button type="primary" onClick={() => getInfo(e.id)}>
                Info
              </Button>
            </div>
          );
        })}
      </div>

      {/* add Modal */}
      <Modal
        title="Add Modal"
        open={isModalOpen}
        onCancel={handleCancel}
        footer={null}
      >
        <form onSubmit={addNewUser} className="flex flex-col gap-4">
          <Input name="inpName" placeholder="Name:" />
          <Input name="inpDesc" placeholder="Description:" />
          <input
            type="file"
            name="inpImg"
            multiple
            className="border bg-gray-100 rounded p-2"
          />
          <button type="submit" className="bg-blue-800 text-white py-2 rounded">
            Save
          </button>
        </form>
      </Modal>

      {/* edit Modal */}
      <Modal
        title="Edit Modal"
        open={isModalOpenE}
        onCancel={handleCancelE}
        footer={null}
      >
        <Input
          value={inpName}
          onChange={(e) => setInpName(e.target.value)}
          name="inpName"
          placeholder="Name:"
        />
        <Input
          value={inpDesc}
          onChange={(e) => setInpDesc(e.target.value)}
          name="inpDesc"
          placeholder="Description:"
        />
        {/* <input
          type="file"
          name="inpImg"
          multiple
          className="border bg-gray-100 rounded p-2"
        /> */}
        <button
          onClick={editUser}
          className="bg-blue-800 w-full mt-5 text-white py-2 rounded"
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

      {/* info Modal */}
      <Modal
        title="Info Modal"
        closable={{ "aria-label": "Custom Close Button" }}
        open={isModalOpenInfo}
        onCancel={handleCancelInfo}
        footer={null}
      >
        <h1 className="text-3xl font-bold mb-3">{infoUser?.name}</h1>
        <h1 className="text-gray-400 font-bold mb-5">{infoUser?.description}</h1>
        {infoUser?.images?.map((img) => {
          return (
            <div>
              <img className="w-full" src={`${urlImage}/${img.imageName}`} alt="" />
            </div>
          );
        })}
      </Modal>
    </>
  );
};

export default App;
