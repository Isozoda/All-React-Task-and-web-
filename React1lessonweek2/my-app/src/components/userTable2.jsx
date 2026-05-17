import React, { useState } from "react";
import avatarOfCard from "../assets/Ellipse 1 (4).png";

const UserTable2 = () => {
  let [users, setUsers] = useState([
    {
      name: "Jons Jonson",
      job: "Product Design Track",
      id: 1,
    },
    {
      name: "Make Jordan",
      job: "Product Design Track",
      id: 2,
    },
    {
      name: "Alison Baker",
      job: "Product Design Track",
      id: 3,
    },
  ]);
  function deleteUser(id) {
    setUsers(users.filter((el) => el.id != id));
    console.log(users);
  }

  let [inpName, setInpName] = useState("");
  let [inpjob, setInpjob] = useState("");

  function addNewUser() {
    let newUser = {
      name: inpName,
      job: inpjob,
    };
    setUsers([...users, newUser]);
    (setInpName(""), setInpjob(""));
  }

  return (
    <>
      <div className="flex justify-between w-[75%] m-auto mb-15">
        <input
          value={inpName}
          onChange={(event) => setInpName(event.target.value)}
          className="border w-70 py-3 px-4 border-blue-400 shadow-blue-500 shadow-2xl rounded-2xl outline-red-500"
          type="text"
          placeholder="Name: "
        />
        <input
          value={inpjob}
          onChange={(event) => setInpjob(event.target.value)}
          className="border w-70 py-3 px-4 border-blue-400 shadow-blue-500 shadow-2xl rounded-2xl outline-red-500"
          type="text"
          placeholder="job: "
        />{" "}
        <button onClick={addNewUser} className="bg-cyan-700 text-white py-3 px-8">
          Create new user
        </button>
      </div>
      <div className="grid w-[93%] m-auto grid-cols-3 gap-5">
        {users.map((userss) => {
          return (
            <div
              key={userss.id}
              className=" px-14 py-11  rounded-2xl text-center bg-[#FFF9F9] shadow-[#00000040] shadow-2xl"
            >
              <img className="mb-5 ml-[13%]" src={avatarOfCard} alt="" />
              <h1 className="text-[#515B34] font-bold text-4xl mb-6">
                {userss.name}
              </h1>
              <h3 className="text-[#D97961] text-2xl mb-7">{userss.job}</h3>
              <p className="text-[#000000] mb-9 text-xl font-semibold">
                I choose product design because i love seeing beautiful
                interfaces and to be able to solve user’s problems.
              </p>
              <h1 className="text-[#515B34] font-bold text-4xl mb-6">
                Contact
              </h1>
              <hr className="border-b-2" />
              <div className="flex justify-between mt-5 m-auto">
                <button className="bg-[#9487D9] text-xs text-white py-4 px-12 ">
                  Edite profile
                </button>
                <button
                  onClick={() => deleteUser(userss.id)}
                  className="bg-[#D97961] text-xs text-white py-4 px-12 "
                >
                  Delete User
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default UserTable2;
