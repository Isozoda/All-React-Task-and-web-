import React, { useState } from "react";
import Avatar from "../assets/Avatar (1).png";
import Avatar2 from "../assets/Avatar (3).png";
import Avatar3 from "../assets/Avatar (4).png";

import deleteImage from "../assets/images 3.png";
import editImage from "../assets/edit-icon-1024x1024-u3a8q4uh 3.png";

const UserTable3 = () => {
  let [users, setUsers] = useState([
    {
      name: "Ricky Crooks",
      email: "Malachi.Murray47@gmail.com",
      img: Avatar,
      age: 20,
      status: "Unpaid",
      id: 1,
    },
    {
      name: "Alfred Cronin",
      email: "Roscoe96@hotmail.com",
      img: Avatar2,
      age: 27,
      status: "Paid",
      id: 2,
    },
    {
      name: "Salvatore Howe",
      email: "Krystina.Swaniawski@gmail.com",
      img: Avatar3,
      age: 28,
      status: "Paid",
      id: 3,
    },
  ]);

  function deleteUser(id) {
    setUsers(users.filter((el) => el.id != id));
    console.log(users);
  }

  let [inpName, setInpName] = useState("");
  let [inpEmail, setInpEmail] = useState("");
  let [inpAge, setInpAge] = useState("");

  function addNewUser() {
    let newUser = {
      name: inpName,
      email: inpEmail,
      age: inpAge,
    };
    setUsers([...users, newUser]);
    (setInpName(""), setInpEmail(""), setInpAge(""));
  }
  return (
    <div>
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
            value={inpEmail}
            onChange={(event) => setInpEmail(event.target.value)}
            className="border w-70 py-3 px-4 border-blue-400 shadow-blue-500 shadow-2xl rounded-2xl outline-red-500"
            type="email"
            placeholder="Email: "
          />
        </div>
        <button
          onClick={addNewUser}
          className="border py-3 px-6 border-none font-semibold rounded-2xl shadow-2xl bg-blue-400 "
        >
          ADD
        </button>
      </div>
      <table className="w-[75%] text-center mt-10 m-auto shadow-2xl shadow-[#24145226] border-[#EAF1F3] rounded-2xl mb-10">
        <thead>
          <tr>
            <th className="text-[#102C3880] text-2xl py-8">
              <div className="flex gap-5 pl-10 items-center">
                <input type="checkbox" />
                <h1 className="text-[#102C3880] text-2xl ">User</h1>
              </div>
            </th>
            <th className="text-[#102C3880] text-2xl py-8">Age</th>
            <th className="text-[#102C3880] text-2xl py-8">Status</th>
            <th className="text-[#102C3880] text-2xl py-8">Method</th>
            <th className="text-[#102C3880] text-2xl py-8">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => {
            return (
              <tr key={user.id}>
                <td className="py-5.5 text-xl w-[40%] pl-10 text-[#102C38] font-semibold">
                  <div className="flex text-start items-center gap-5">
                    <input type="checkbox" />
                    <img className="w-12 h-12" src={user.img} alt="" />
                    <div className="">
                      <h4 className="text-[#09090B] text-xl font-semibold mb-0">
                        {user.name}
                      </h4>
                      <p className="text-[#71717A] text-[15px] font-bold">
                        {user.email}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="py-5.5 text-xl text-[#102C38] font-semibold">
                  {user.age}
                </td>
                <td className="text-xl font-semibold">{user.status}</td>

                <td className="py-5.5 text-xl text-[#102C38] font-semibold">
                  PayPal
                </td>
                <td>
                  <div className="flex justify-center items-center gap-5 ">
                    <img
                      onClick={() => deleteUser(user.id)}
                      className="w-6 h-6"
                      src={deleteImage}
                      alt=""
                    />
                    <img
                      className="w-6 h-6"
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
    </div>
  );
};

export default UserTable3;
