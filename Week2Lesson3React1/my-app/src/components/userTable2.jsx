import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
} from "@mui/material";
import React, { useState } from "react";
import personIMage from "../assets/image.png";
import WoomenImage from "../assets/image copy.png";

import editImage from "../assets/pencil-fiiled.png";
import deleteImage from "../assets/trash-filled.png";

const UserTable2 = () => {
  let [users, setUsers] = useState([
    {
      id: 1,
      name: "Allosaurus web app",
      img: personIMage,
      status: true,
      date: "15 Mar 2021, 12:47 PM",
    },
    {
      id: 2,
      name: "MicroRaptor website",
      img: personIMage,
      status: true,
      date: "15 Mar 2021, 12:47 PM",
    },
    {
      id: 3,
      name: "Erketu",
      img: personIMage,
      status: true,
      date: "15 Mar 2021, 12:47 PM",
    },
    {
      id: 4,
      name: "Horus",
      img: personIMage,
      status: true,
      date: "15 Mar 2021, 12:47 PM",
    },
    {
      id: 5,
      name: "Hathor",
      img: WoomenImage,
      status: false,
      date: "15 Mar 2021, 12:47 PM",
    },
    {
      id: 6,
      name: "Anubis",
      img: personIMage,
      status: true,
      date: "15 Mar 2021, 12:47 PM",
    },
  ]);

  //delete

  function deleteUser(id) {
    setUsers((users = users.filter((el) => el.id != id)));
  }

  //add

  const [AddModal, setAddModal] = useState(false); // az tarafi dialog

  let [inpName, setInpName] = useState("");
  let [selectStatus, setSelectStatus] = useState("active");
  let [inpDate, setInpDate] = useState("");
  let [inpImage, setInpImage] = useState("");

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
        status: selectStatus == "active",
        date: inpDate,
        image: inpImage,
      },
    ]);
    handleClose();
    setInpName("");
    setInpDate("");
    setInpImage("");
  }

  // edit

  const [AddModalE, setAddModalE] = useState(false); // az tarafi dialog

  let [inpNameE, setInpNameE] = useState("");
  let [selectStatusE, setSelectStatusE] = useState("active");
  let [inpDateE, setInpDateE] = useState("");
  let [inpImageE, setInpImageE] = useState("");

  let [idx, setIdx] = useState(null);

  const handleClickOpenE = () => {
    setAddModalE(true);
  };

  const handleCloseE = () => {
    setAddModalE(false);
  };

  function editUser() {
    setUsers(
      (users = users.map((user) => {
        if (user.id == idx) {
          return {
            ...user,
            id: Date.now(),
            name: inpNameE,
            status: selectStatusE == "active",
            date: inpDateE,
            img: inpImageE,
          };
        }
        return user;
      })),
    );
    handleCloseE();
  }

  // search

  let [search, setSeatch] = useState("");

  // filterbystatus

  let [select, setselect] = useState("");

  return (
    <>
      <div className="flex mb-8 justify-between w-[85%] m-auto">
        <div className="flex gap-5">
          <select
            onChange={(e) => setselect(e.target.value)}
            className="py-3 border rounded-2xl px-5"
          >
            <option value="">All</option>
            <option value="true">On track</option>
            <option value="false">At risk</option>
          </select>
          <TextField
            value={search}
            onChange={(e) => setSeatch(e.target.value)}
            label="Search"
            variant="filled"
          />
        </div>
        <Button onClick={handleClickOpen}>+ New project</Button>
      </div>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Project Name</th>
            <th>PM</th>
            <th>Status</th>
            <th>Last update</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users
            .filter((user) =>
              user.name.toLowerCase().includes(search.toLowerCase()),
            )
            .filter((user) => user.status.toString().includes(select))
            .map((user, i) => {
              return (
                <tr key={user.id}>
                  <td>{i + 1}</td>
                  <td className="w-[30%]">
                    <h1 className="text-blue-500 pl-29 font-bold text-start">
                      {user.name}
                    </h1>
                  </td>
                  <td>
                    <img
                      className="w-10 h-10 border-2 border-blue-700 rounded-full"
                      src={user.img}
                      alt=""
                    />
                  </td>
                  <td className="w-[10%]">
                    <p
                      className={`${user.status == true ? "text-green-400 bg-green-200 py-1 px-0 w-20 text-center rounded-2xl font-bold" : "text-red-500 bg-red-200 py-1 px-0 w-20 text-center rounded-2xl font-bold"}`}
                    >
                      {user.status == true ? "On track" : "At risk"}
                    </p>
                  </td>
                  <td>
                    <p>{user.date}</p>
                  </td>
                  <td>
                    <div className="flex gap-5 justify-center">
                      <img
                        onClick={() => deleteUser(user.id)}
                        src={deleteImage}
                        alt=""
                      />
                      <img
                        onClick={() => {
                          handleClickOpenE();
                          setIdx(user.id);
                          setInpNameE(user.name);
                          setInpImageE(user.img);
                          setInpDateE(user.date);
                          selectStatusE(
                            user.status == true ? "active" : "inactive",
                          );
                        }}
                        src={editImage}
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
            value={inpImage}
            onChange={(e) => setInpImage(e.target.value)}
            label="Image"
            variant="filled"
          />
          <TextField
            value={inpDate}
            onChange={(e) => setInpDate(e.target.value)}
            label="Date"
            variant="filled"
            type="date"
          />
          <select
            value={selectStatus}
            onChange={(e) => setSelectStatus(e.target.value)}
          >
            <option value="active">On track</option>
            <option value="inactive">At risk</option>
          </select>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Disagree</Button>
          <Button onClick={addNewUser} autoFocus>
            Agree
          </Button>
        </DialogActions>
      </Dialog>

      {/* dialog az edit */}

      <Dialog
        open={AddModalE}
        onClose={handleCloseE}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">{"Edit User"}</DialogTitle>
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
            value={inpImageE}
            onChange={(e) => setInpImageE(e.target.value)}
            label="Image"
            variant="filled"
          />
          <TextField
            value={inpDateE}
            onChange={(e) => setInpDateE(e.target.value)}
            label="Date"
            variant="filled"
          />
          <select
            value={selectStatusE}
            onChange={(e) => setSelectStatusE(e.target.value)}
          >
            <option value="active">On track</option>
            <option value="inactive">At risk</option>
          </select>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseE}>Disagree</Button>
          <Button onClick={editUser} autoFocus>
            Agree
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default UserTable2;
