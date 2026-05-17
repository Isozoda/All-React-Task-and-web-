import React, { useState } from "react";

import { Button, Dialog, TextField } from "@mui/material";

import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";

import add from "../assets/11065775 1.png";
import imageOfCrads from "../assets/image container.png";
import deleteImage from "../assets/6861362 1 (1).png";
import editImage from "../assets/sign-up-icon-signup-square-box-on-transparent-background-free-png 1.png";

const CardsOfhomeWork = () => {
  let [users, setUsers] = useState([
    {
      img: imageOfCrads,
      name: "Snickers Off-White 2024",
      company: "Nike",
      price: 38.0,
      id: 1,
      status: true,
    },
    {
      img: imageOfCrads,
      name: "Snickers Off-Black 2026",
      company: "Polo",
      price: 50.6,
      id: 2,
      status: false,
    },
    {
      img: imageOfCrads,
      name: "Snickers Off - Red 2000",
      company: "Lacoste",
      price: 23.87,
      id: 3,
      status: true,
    },
  ]);

  //add

  const [AddModal, setAddModal] = useState(false); // az tarafi dialog

  let [inpName, setInpName] = useState("");
  let [inpCompany, setInpCompany] = useState("");
  let [inpPrice, setInpPrice] = useState("");
  let [selectStatus, setSelectStatus] = useState("active");
  let [inpImg, setInpImg] = useState("");

  const handleClickOpen = () => {
    setAddModal(true);
  };

  const handleClose = () => {
    setAddModal(false);
  };

  function addNewUser() {
    setUsers([
      ...users,
      {
        id: Date.now(),
        name: inpName,
        company: inpCompany,
        price: inpPrice,
        img: inpImg,
        status: selectStatus == "active",
      },
    ]);
    handleClose();
    setInpName("");
    setInpPrice("");
    setInpCompany("");
    setInpImg("");
  }

  //edit

  const [EditModal, setEditModal] = useState(false); // az tarafi dialog

  let [inpNameE, setInpNameE] = useState("");
  let [inpCompanyE, setInpCompanyE] = useState("");
  let [inpPriceE, setInpPriceE] = useState("");
  let [selectStatusE, setSelectStatusE] = useState("active");
  let [inpImgE, setInpImgE] = useState("");

  let [idx, setIdx] = useState(null);

  const handleClickOpenE = () => {
    setEditModal(true);
  };

  const handleCloseE = () => {
    setEditModal(false);
  };

  function editUser() {
    setUsers(
      (users = users.map((user) => {
        if (user.id == idx) {
          return {
            ...user,
            name: inpNameE,
            company: inpCompanyE,
            price: inpPriceE,
            img: inpImgE,
            status: selectStatusE == "active",
          };
        }
        return user;
      })),
    );
    handleCloseE();
  }

  //search

  let [serach, setSearch] = useState("");

  // delete
  function deleteUser(id) {
    setUsers((users = users.filter((el) => el.id != id)));
  }

  return (
    <>
      <div className="flex w-[85%] m-auto my-5 justify-between items-center">
        <TextField value={serach} onChange={(e)=> setSearch(e.target.value)} label="search" />
        <img onClick={handleClickOpen} src={add} alt="" />
      </div>

      <div className="grid grid-cols-3 w-[85%] m-auto gap-8">
        {users.filter((user)=> user.name.toLowerCase().includes(serach.toLowerCase())).map((product) => {
          return (
            <div className="shadow-2xl rounded-2xl p-6">
              <img className="mb-8 w-full" src={product.img} alt="" />
              <div className="flex justify-between w-[80%] m-auto mb-3 items-center">
                <h1
                  className={`${product.status == true ? " text-[#252B42] text-2xl font-bold" : "text-red-600 font-bold text-2xl"}`}
                >
                  {product.name}
                </h1>
                <img
                  onClick={() => deleteUser(product.id)}
                  src={deleteImage}
                  alt=""
                />
              </div>
              <div className="flex items-center justify-between w-[80%] m-auto mb-3">
                <div className="">
                  <p className="text-[#737373] mb-5 text-[17px] font-light">
                    {product.company}
                  </p>
                  <p className="text-[#2E2E2E] text-[18px] font-bold ">
                    ${product.price}
                  </p>
                </div>
                <img
                  onClick={() => {
                    handleClickOpenE();
                    setIdx(product.id);
                    setInpNameE(product.name);
                    setInpCompanyE(product.company);
                    setInpPriceE(product.price);
                    setInpImgE(product.img);
                    selectStatusE(
                      product.status == true ? "active" : "inactive",
                    );
                  }}
                  src={editImage}
                  alt=""
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* dialog of add */}

      <Dialog
        open={AddModal}
        onClose={handleClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">{"Add New Product"}</DialogTitle>
        <DialogContent
          style={{
            display: "flex",
            flexDirection: "column",
            width: "100%",
            gap: "30px",
          }}
        >
          <TextField
            value={inpImg}
            onChange={(e) => setInpImg(e.target.value)}
            label="Image"
            variant="filled"
          />
          <TextField
            value={inpName}
            onChange={(e) => setInpName(e.target.value)}
            label="Name"
            variant="filled"
          />
          <TextField
            value={inpCompany}
            onChange={(e) => setInpCompany(e.target.value)}
            label="Company"
            variant="filled"
          />
          <TextField
            value={inpPrice}
            onChange={(e) => setInpPrice(e.target.value)}
            label="Price"
            variant="filled"
          />
          <select
            value={selectStatus}
            onChange={(e) => setSelectStatus(e.target.value)}
          >
            <option value="active">Active</option>
            <option value="inactive">InActive</option>
          </select>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Disagree</Button>
          <Button onClick={addNewUser} autoFocus>
            Agree
          </Button>
        </DialogActions>
      </Dialog>

      {/* dialog of edit */}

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
            value={inpImgE}
            onChange={(e) => setInpImgE(e.target.value)}
            label="Image"
            variant="filled"
          />
          <TextField
            value={inpNameE}
            onChange={(e) => setInpNameE(e.target.value)}
            label="Name"
            variant="filled"
          />
          <TextField
            value={inpCompanyE}
            onChange={(e) => setInpCompanyE(e.target.value)}
            label="Company"
            variant="filled"
          />
          <TextField
            value={inpPriceE}
            onChange={(e) => setInpPriceE(e.target.value)}
            label="Price"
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

export default CardsOfhomeWork;
