import React, { useState } from "react";
import Avatar from "../assets/Avatars (4).png";
import editImage from "../assets/edit.png";
import deleteImage from "../assets/6861362 1.png";

import Avatar2 from "../assets/Avatars (5).png";
import Avatar3 from "../assets/photoProfil.png";
import Avatar4 from "../assets/Avatars (6).png";

const UserTable1 = () => {
  let [users, setUsers] = useState([
    {
      name: "Bessie Cooper",
      company: "IBM",
      img: Avatar,
      age: 21,
      id: 1,
    },
    {
      name: "Wade Warren",
      company: "L'Oréal",
      img: Avatar2,
      age: 20,
      id: 2,
    },
    {
      name: "Arlene McCoy",
      company: "Gillette",
      img: Avatar3,
      age: 29,
      id: 3,
    },
    {
      name: "Jenny Wilson",
      company: "MasterCard",
      img: Avatar4,
      age: 23,
      id: 4,
    },
  ]);

  function deleteUser(id) {
    setUsers(users.filter((el) => el.id != id));
    console.log(users);
  }

    const [AddModal, setAddModal] = useState(false);

     const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  let [inpName, setInpName] = useState("");
  let [inpCompany, setInpCompany] = useState("");
  let [inpAge, setInpAge] = useState("");

  function addNewUser() {
    let newUser = {
      name: inpName,
      company: inpCompany,
      age: inpAge,
    };
    setUsers([...users, newUser]);
    (setInpName(""), setInpCompany(""), setInpAge(""));
  }

  function editUser() {
    setUser(users=users.map((user) => {
      if(user.idx == idx) {
        return {
          ...user,
          name: inpNameEdit,
          age: inpAgeEdit,
          company: inpCompany
        }
      }
      return user
    }))
    
  }

  return (
    <>
      <h1 className="text-6xl w-[75%] mx-auto my-15 font-bold mb-5 ">
        Easy <span className="text-[#357860]"> table component</span>
      </h1>
      <div className="flex justify-between w-[75%] mt-20 mb-20 m-auto items-center">
        <div className="flex gap-12">
          <input
            value={inpName}
            onChange={(event) => setInpName(event.target.value)}
            className="border w-70 py-3 px-4 border-blue-400 shadow-blue-500 shadow-2xl rounded-2xl outline-red-500"
            type="text"
            placeholder="Name: "
          />
          <input
            value={inpAge}
            onChange={(event) => setInpAge(event.target.value)}
            className="border w-70 py-3 px-4 border-blue-400 shadow-blue-500 shadow-2xl rounded-2xl outline-red-500"
            type="number"
            placeholder="Age:"
          />

          <input
            value={inpCompany}
            onChange={(event) => setInpCompany(event.target.value)}
            className="border w-70 py-3 px-4 border-blue-400 shadow-blue-500 shadow-2xl rounded-2xl outline-red-500"
            type="text"
            placeholder="Company"
          />
        </div>
        <button
          onClick={addNewUser}
          className="border py-3 px-6 border-none font-bold rounded-2xl shadow-2xl bg-[gray] "
        >
          Add User
        </button>
      </div>
      <table className="w-[75%] text-center mt-10 m-auto shadow-2xl shadow-[#24145226] border-[#EAF1F3] rounded-2xl mb-10">
        <thead>
          <tr>
            <th className="text-[#102C3880] text-2xl py-8">Name</th>
            <th className="text-[#102C3880] text-2xl py-8">Company</th>
            <th className="text-[#102C3880] text-2xl py-8">User</th>
            <th className="text-[#102C3880] text-2xl py-8">Age</th>
            <th className="text-[#102C3880] text-2xl py-8">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => {
            return (
              <tr key={user.id}>
                <td className="py-5.5 text-xl text-[#102C38] font-semibold">
                  {user.name}
                </td>
                <td className="py-5.5 text-xl text-[#102C38] font-semibold">
                  {user.company}
                </td>
                <td>
                  <img
                    src={user.img}
                    className="w-10 h-10 rounded-full m-auto"
                  />
                </td>

                <td className="py-5.5 text-xl text-[#102C38] font-semibold">
                  {user.age}
                </td>
                <td>
                  <div className="flex justify-center items-center gap-5 ">
                    <img className="w-6 h-6" src={editImage} alt="" />
                    <img
                      onClick={() => deleteUser(user.id)}
                      className="w-6 h-6"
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
    </>
  );
};

export default UserTable1;
