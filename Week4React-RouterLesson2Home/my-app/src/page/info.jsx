import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import axios from "axios";
import image from "../assets/thumbnails.png";

let url = "http://37.27.29.18:8001/api/to-dos";
let urlImage = "http://37.27.29.18:8001/images";

const InfoPage = () => {
  let [usersInfo, setUsersInfo] = useState({});
  let { id } = useParams();
  async function getById() {
    try {
      let { data } = await axios.get(`${url}/${id}`);
      setUsersInfo(data.data);
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    getById();
  }, []);

  return (
    <>
      <div className="w-[90%] m-auto">
        <div className="">
          <p className="text-[#9A9CA5] mt-20 mb-10 font-bold ">
            Homepage / work / Modern Cottage
          </p>
          <h1 className="text-[#1E212C] text-6xl font-bold mb-15">
            {usersInfo?.name}
          </h1>
          {usersInfo?.images?.slice(0, 1).map((img) => {
            return (
              <img
                className="w-full h-150 mb-10"
                src={`${urlImage}/${img.imageName}`}
                alt=""
              />
            );
          })}
          <div className="flex mt-25 items-center justify-between mb-25">
            <div className="">
              <h1 className="text-[#1E212C] font-bold text-5xl mb-10">
                Project goal
              </h1>
              <p className="text-[#424551] font-semibold w-130">
                Description: {usersInfo?.description}
              </p>
            </div>
            <div className="shadow rounded-xl w-122 py-10 px-15">
              <div className="flex mb-4 items-center justify-between ">
                <h1 className="text-[#1E212C] font-bold">LOCATION</h1>
                <p className="text-[#787A80] font-semibold">
                  2464 Royal Ln. Mesa, New Jersey
                </p>
              </div>
              <div className="flex mb-4 items-center justify-between ">
                <h1 className="text-[#1E212C] font-bold">CLIENT</h1>
                <p className="text-[#787A80] font-semibold">
                  Darlene Robertson
                </p>
              </div>
              <div className="flex mb-4 items-center justify-between ">
                <h1 className="text-[#1E212C] font-bold">ARCHITECT</h1>
                <p className="text-[#787A80] font-semibold">HIK Architecture</p>
              </div>
              <div className="flex mb-4 items-center justify-between ">
                <h1 className="text-[#1E212C] font-bold">SIZE</h1>
                <p className="text-[#787A80] font-semibold">840 sq. feet</p>
              </div>
              <div className="flex mb-4 items-center justify-between ">
                <h1 className="text-[#1E212C] font-bold">VALUE</h1>
                <p className="text-[#787A80] font-semibold">$2 million</p>
              </div>
              <div className="flex mb-4 items-center justify-between ">
                <h1 className="text-[#1E212C] font-bold">COMPLETED</h1>
                <p className="text-[#787A80] font-semibold">May 2020</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default InfoPage;
