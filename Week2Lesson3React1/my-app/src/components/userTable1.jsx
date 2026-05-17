import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
} from "@mui/material";
import React, { useState } from "react";

import "../App.css";

import editImage from "../assets/pencil-fiiled.png";
import deleteImage from "../assets/trash-filled.png";

const UserTable1 = () => {
  let [users, setUsers] = useState([
    {
      id: 1,
      name: "Ann Culhane",
      phone: "5684236526",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla...",
      status: "Open",
      rate: 70.0,
      balance: -270,
      deposit: 500.0,
    },
    {
      id: 2,
      name: "Ahmad Rosser",
      phone: "5684236527",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla...",
      status: true,
      rate: 70.0,
      balance: 270.0,
      deposit: 500.0,
    },
    {
      id: 3,
      name: "Zain Calzoni",
      phone: "5684236528",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla...",
      status: false,
      rate: 70.0,
      balance: -20.0,
      deposit: 500.0,
    },
    {
      id: 4,
      name: "Leo Stanton",
      phone: "5684236529",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla...",
      status: true,
      rate: 70.0,
      balance: 600.0,
      deposit: 500.0,
    },
    {
      id: 5,
      name: "Kaiya Vetrovs",
      phone: "5684236530",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla...",
      status: false,
      rate: 70.0,
      balance: -350.0,
      deposit: 500.0,
    },
    {
      id: 6,
      name: "Ryan Westervelt",
      phone: "5684236531",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla...",
      status: true,
      rate: 70.0,
      balance: -270.0,
      deposit: 500.0,
    },
    {
      id: 7,
      name: "Corey Stanton",
      phone: "5684236532",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla...",
      status: true,
      rate: 70.0,
      balance: 30.0,
      deposit: 500.0,
    },
  ]);

  //delete

  function deleteUser(id) {
    setUsers((users = users.filter((el) => el.id != id)));
  }

  //add

  const [AddModal, setAddModal] = useState(false); // az tarafi dialog

  let [inpName, setInpName] = useState("");
  let [inpPhone, setInpPhone] = useState("");
  let [inpDescription, setInpDescription] = useState("");
  let [selectStatus, setSelectStatus] = useState("active");
  let [inpRate, setInpRate] = useState("");
  let [inpBalance, setInpBalance] = useState("");
  let [inpDeposit, setInpDeposit] = useState("");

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
        phone: inpPhone,
        description: inpDescription,
        status: selectStatus == "active",
        rate: inpRate,
        balance: inpBalance,
        deposit: inpDeposit,
      },
    ]);
    handleClose();
    setInpName("");
    setInpPhone("");
    setInpDescription("");
    setInpRate("");
    setInpBalance("");
    setInpDeposit("");
  }

  //edit

  const [EditModal, setEditModal] = useState(false); // az tarafi dialog

  let [inpNameE, setInpNameE] = useState("");
  let [inpPhoneE, setInpPhoneE] = useState("");
  let [inpDescriptionE, setInpDescriptionE] = useState("");
  let [selectStatusE, setSelectStatusE] = useState("active");
  let [inpRateE, setInpRateE] = useState("");
  let [inpBalanceE, setInpBalanceE] = useState("");
  let [inpDepositE, setInpDepositE] = useState("");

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
            id: Date.now(),
            name: inpNameE,
            phone: inpPhoneE,
            description: inpDescriptionE,
            status: selectStatusE == "active",
            rate: inpRateE,
            balance: inpBalanceE,
            deposit: inpDepositE,
          };
        }
        return user;
      })),
    );
    handleCloseE();
  }

  //  search

  let [search, setSearch] = useState("");

  // checkbox

  function editStatus(id) {
    setUsers(
      (users = users.map((user) => {
        if (user.id == id) {
          return { ...user, status: !user.status };
        }
        return user;
      })),
    );
  }

  return (
    <>
      <div className="flex w-[85%] m-auto mb-8 my-5 justify-between items-center">
        <TextField
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          label="search"
        />
        <button
          onClick={handleClickOpen}
          className="bg-[#2264E5] px-5 py-3 rounded-xl font-bold text-white shadow-[#2264E51F] shadow-2xs"
        >
          + Add customernk
        </button>
      </div>

      <table>
        <thead>
          <tr>
            <th>
              <input type="checkbox" />
            </th>
            <th>ID</th>
            <th className="w-[20%]">Name</th>
            <th>Description</th>
            <th>Status</th>
            <th>Rate</th>
            <th>Balance</th>
            <th>Deposit</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users
            .filter((user) =>
              user.name.toLowerCase().includes(search.toLowerCase()),
            )
            .map((user, i) => {
              return (
                <tr>
                  <td>
                    <input
                      onClick={() => editStatus(user.id)}
                      type="checkbox"
                    />
                  </td>
                  <td>{i + 1}</td>
                  <td>
                    <div className="text-start pl-18">
                      <h1 className="text-[#171C26] mb-2 font-semibold">
                        {user.name}
                      </h1>
                      <h1 className="text-[#687182] font-400">{user.phone}</h1>
                    </div>
                  </td>
                  <td className="w-[20%]">
                    {user.description.slice(0, 26) + "..."}
                  </td>
                  <td>
                    <p
                      className={`${user.status == true ? "bg-[#E1FCEF] py-2 px-2 rounded-xl text-[#14804A] " : "bg-[#F0F1FA] py-2 px-2 rounded-xl text-[#4F5AED]"}`}
                    >
                      {user.status == true ? "Paid" : "Open"}
                    </p>
                  </td>
                  <td>
                    <div className="">
                      <h1 className="text-[#464F60] font-semibold mb-2 ">
                        {user.rate}
                      </h1>
                      <p className="text-[#606F89] ">CAD</p>
                    </div>
                  </td>
                  <td>
                    <h1
                      className={`${user.balance < 0 ? "text-[red] font-bold" : "text-[green] font-bold"}`}
                    >
                      {user.balance}$
                    </h1>
                    <p className="text-[#606F89] ">CAD</p>
                  </td>
                  <td>
                    <div>
                      <h1 className="text-[#464F60] font-semibold">
                        {user.deposit}
                      </h1>
                      <p className="text-[#606F89] ">CAD</p>
                    </div>
                  </td>
                  <td>
                    <div className="flex items-center gap-5 justify-center">
                      <img
                        onClick={() => {
                          handleClickOpenE();
                          setIdx(user.id);
                          setInpNameE(user.name);
                          setInpPhoneE(user.phone);
                          setInpDescriptionE(user.description);
                          setInpRateE(user.rate);
                          setInpBalanceE(user.balance);
                          setInpDepositE(user.deposit);
                          selectStatusE(
                            user.status == true ? "active" : "inactive",
                          );
                        }}
                        src={editImage}
                        alt=""
                      />
                      <img
                        onClick={() => deleteUser(user.id)}
                        src={deleteImage}
                        alt=""
                      />
                    </div>
                  </td>
                </tr>
              );
            })}
        </tbody>
      </table>

      {/* dialog az add */}

      <Dialog
        open={AddModal}
        onClose={handleClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">{"Add New User"}</DialogTitle>
        <DialogContent
          style={{
            display: "flex",
            flexDirection: "column",
            width: "100%",
            gap: "30px",
          }}
        >
          <TextField
            value={inpName}
            onChange={(e) => setInpName(e.target.value)}
            label="Name"
            variant="filled"
          />
          <TextField
            value={inpPhone}
            onChange={(e) => setInpPhone(e.target.value)}
            label="Phone"
            variant="filled"
          />
          <TextField
            value={inpDescription}
            onChange={(e) => setInpDescription(e.target.value)}
            label="Description"
            variant="filled"
          />
          <TextField
            value={inpRate}
            onChange={(e) => setInpRate(e.target.value)}
            label="Rate"
            variant="filled"
          />
          <TextField
            value={inpBalance}
            onChange={(e) => setInpBalance(e.target.value)}
            label="balance"
            variant="filled"
          />
          <TextField
            value={inpDeposit}
            onChange={(e) => setInpDeposit(e.target.value)}
            label="Deposit"
            variant="filled"
          />
          <select
            value={selectStatus}
            onChange={(e) => setSelectStatus(e.target.value)}
          >
            <option value="active">Paid</option>
            <option value="inactive">Open</option>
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
            value={inpNameE}
            onChange={(e) => setInpNameE(e.target.value)}
            label="Name"
            variant="filled"
          />
          <TextField
            value={inpPhoneE}
            onChange={(e) => setInpPhoneE(e.target.value)}
            label="Phone"
            variant="filled"
          />
          <TextField
            value={inpDescriptionE}
            onChange={(e) => setInpDescriptionE(e.target.value)}
            label="Description"
            variant="filled"
          />
          <TextField
            value={inpRateE}
            onChange={(e) => setInpRateE(e.target.value)}
            label="Rate"
            variant="filled"
          />
          <TextField
            value={inpBalanceE}
            onChange={(e) => setInpBalanceE(e.target.value)}
            label="Balance"
            variant="filled"
          />
          <TextField
            value={inpDepositE}
            onChange={(e) => setInpDepositE(e.target.value)}
            label="Balance"
            variant="filled"
          />

          <select
            value={selectStatusE}
            onChange={(e) => setSelectStatusE(e.target.value)}
          >
            <option value="active">Paid</option>
            <option value="inactive">Open</option>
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

export default UserTable1;
