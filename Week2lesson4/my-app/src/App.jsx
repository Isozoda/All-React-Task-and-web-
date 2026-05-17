import React, { useEffect, useState } from "react";
import logo from "./assets/Logo Shapes 59.png";
import bell from "./assets/carbon_notification-new.png";
import stariMAGE from "./assets/Rating.png";

import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";

import infoIcon from "./assets/Minimalist_info_Icon 1.png";
import deleteImage from "./assets/images 2 (2).png";
import editImage from "./assets/687044-200 2.png";
import TextField from "@mui/material/TextField";

const url = "https://6992e8498f29113acd3f4c38.mockapi.io/Apireact";

const App = () => {
  let [users, setUsers] = useState([]);

  async function get() {
    try {
      let res = await fetch(url);
      let data = await res.json();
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
      await fetch(`${url}/${id}`, { method: "DELETE" });
      get();
    } catch (error) {
      console.error(error);
    }
  }

  // add

  async function addUser(e) {
    e.preventDefault();
    let newUser = {
      name: e.target["inpName"].value,
      avatar: e.target["inpimg"].value,
      description: e.target["inpDescription"].value,
      price: e.target["inpPrice"].value,
    };

    try {
      await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newUser),
      });
      get();
      e.target.reset();
    } catch (error) {
      console.error(error);
    }
  }

  // search

  let [serach, setSearch] = useState("");

  // filterby status

  let [select, setSelect] = useState("");

  /// edit

  const [EditModal, setEditModal] = useState(false);

  let [inpNameE, setInpNameE] = useState("");
  let [inpDescriptionE, setInpDescriptionE] = useState("");
  let [selectStatusE, setSelectStatusE] = useState("active");
  let [inpPrice, setInpPrice] = useState("");
  let [inpImg, setInpImg] = useState("");

  let [idx, setIdx] = useState(null);

  const handleClickOpenE = () => {
    setEditModal(true);
  };

  const handleCloseE = () => {
    setEditModal(false);
  };

  async function editUser() {
    let newUser = {
      name: inpNameE,
      description: inpDescriptionE,
      status: selectStatusE === "active",
      price: inpPrice,
      avatar: inpImg,
    };

    try {
      await fetch(`${url}/${idx}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newUser),
      });

      get();
      handleCloseE();
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <>
      <header className=" bg-[#BFB4B4] mb-20 text-white">
        <div className="flex w-[90%] m-auto justify-between items-center">
          <img src={logo} alt="" />
          <h1 className="font-bold">Products Services Blog </h1>
          <input
            onChange={(e) => setSearch(e.target.value)}
            type="search"
            placeholder="Search something..."
            className="bg-[#EFEFEF5E] rounded-xl py-3 px-6 w-xs "
          />
          <select className="text-black">
            <option value="">Abdullo</option>
            <option value="">Abdullo</option>
            <option value="">Abdullo</option>
          </select>
          <img src={bell} alt="" />
        </div>
      </header>
      <div className="flex mb-10 items-start gap-14 w-[90%] m-auto">
        <div className="flex mt-10 flex-col">
          <select
            onChange={(e) => setSelect(e.target.value)}
            className="bg-[#964C9A] rounded-xl w-60 py-4 mb-3 px-6 text-white font-semibold"
            name=""
          >
            <option value="">ALL</option>
            <option value="true">Active</option>
            <option value="false">inactive</option>
          </select>

          <form className="flex flex-col" onSubmit={addUser}>
            <input
              className="py-4 px-6 w-60 shadow-xl border  border-blue-200 mb-5 rounded-xl"
              type="text"
              name="inpName"
              placeholder="Name"
            />
            <input
              className="py-4 px-6 w-60 shadow-xl border  border-blue-200 mb-5 rounded-xl"
              type="text"
              name="inpDescription"
              placeholder="Description:"
            />
            <input
              className="py-4 px-6 w-60 shadow-xl border  border-blue-200 mb-5 rounded-xl"
              type="number"
              name="inpPrice"
              placeholder="Price:"
            />
            <input
              className="py-4 px-6 w-60 shadow-xl border  border-blue-200 mb-5 rounded-xl"
              name="inpimg"
              placeholder="img"
            />
            <button
              type="submit"
              className="bg-[#964C9AA6] text-white  rounded-xl w-60 py-4 mb-3 px-6 font-bold"
            >
              Add New Product
            </button>
          </form>

          <button className="bg-[#964C9A] text-white  rounded-xl w-60 py-4 mb-3 px-6 font-bold">
            Sort
          </button>
        </div>
        <div className="">
          <h1 className="text-[#000000] text-xl font-bold mb-4">
            Popular Products
          </h1>
          <div className="grid grid-cols-2 gap-10">
            {users
              .filter((user) =>
                user.name.toLowerCase().includes(serach.toLowerCase()),
              )
              .filter((e) => e.status.toString().includes(select))
              .map((product) => {
                return (
                  <div
                    key={product.id}
                    className="p-4 shadow-[#0000001A] rounded-xl shadow-xl"
                  >
                    <div className="flex gap-4">
                      <img
                        className="w-40 h-40 rounded-xl"
                        src={product.avatar}
                        alt=""
                      />
                      <div className="">
                        <h1 className="text-[#000000] text-xl font-semibold mb-2">
                          {product.name}
                        </h1>
                        <p className="font-light mb-2">{product.description}</p>
                        <h1 className="text-xl font-bold">${product.price}</h1>
                        <p className="text-[#7B61FF] font-bold mb-1">
                          You save $1
                        </p>
                        <img src={stariMAGE} alt="" />
                        <div className="flex ml-28 items-center gap-4">
                          <img src={infoIcon} alt="" />
                          <input className="w-6 h-6" type="checkbox" />
                          <img
                            onClick={() => deleteUsers(product.id)}
                            src={deleteImage}
                            alt=""
                          />
                          <img
                            onClick={() => {
                              handleClickOpenE();
                              setIdx(product.id);
                              setInpNameE(product.name);
                              setInpDescriptionE(product.description);
                              setInpImg(product.avatar);
                              setInpPrice(product.price);
                              selectStatusE(
                                product.status == true ? "active" : "inactive",
                              );
                            }}
                            src={editImage}
                            alt=""
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      </div>
      <Dialog
        open={EditModal}
        onClose={handleCloseE}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">{"Edit Product"}</DialogTitle>
        <DialogContent
          style={{
            display: "flex",
            flexDirection: "column",
            width: "100%",
            gap: "30px",
          }}
        >
          <TextField
            value={inpNameE}
            onChange={(e) => setInpNameE(e.target.value)}
            label="Name"
            variant="filled"
          />
          <TextField
            value={inpDescriptionE}
            onChange={(e) => setInpDescriptionE(e.target.value)}
            label="Description"
            variant="filled"
          />
          <TextField
            value={inpPrice}
            onChange={(e) => setInpPrice(e.target.value)}
            label="Price"
            variant="filled"
          />
          <TextField
            value={inpImg}
            onChange={(e) => setInpImg(e.target.value)}
            label="Img"
            variant="filled"
          />

          <select
            value={selectStatusE}
            onChange={(e) => setSelectStatusE(e.target.value)}
          >
            <option value="active">Active</option>
            <option value="inactive">InActive</option>
          </select>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseE}>Disagree</Button>
          <Button onClick={editUser}>Agree</Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default App;
