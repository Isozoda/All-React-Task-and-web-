import React, { useEffect, useState } from "react";
import image2 from "../assets/image copy 12.png";
import image3 from "../assets/image copy 13.png";
import image4 from "../assets/image copy 14.png";
import image6 from "../assets/image copy 15.png";
import image7 from "../assets/image copy 16.png";
import imageSction from "../assets/image (3).png";
import image8 from "../assets/image copy 17.png";
import image9 from "../assets/image copy 18.png";
import image10 from "../assets/image copy 19.png";
import image11 from "../assets/image copy 20.png";
import image12 from "../assets/image copy 21.png";
import { Link } from "react-router";
import axios from "axios";

let url = "http://37.27.29.18:8001/api/to-dos";
let urlImage = "http://37.27.29.18:8001/images";

const Work = () => {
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

  async function deletePro(id) {
    try {
      await axios.delete(`${url}?id=${id}`);
      get();
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div>
      <div id="bg4" className="">
        <p className="text-[#424551] w-[90%] m-auto pt-30 font-bold mb-13">
          Homepage / Work
        </p>
        <h1 className="text-[#1E212C] w-[90%] m-auto text-7xl font-black mb-3 ">
          OUR WORK
        </h1>
        <p className="text-[#787A80] w-[90%] m-auto text-xl font-semibold">
          Our portfolio represents 20 years of construction experience <br />{" "}
          backed by a passion for perfect client service, quality and <br />{" "}
          innovations in consctuction industry.
        </p>
      </div>
      <div className="grid w-[90%] mb-30 relative bottom-20 m-auto grid-cols-5 gap-5">
        <div className="bg-[#FF5A30] shadow rounded-xl text-white p-8 text-center">
          <img className="mb-4 ml-20" src={image2} alt="" />
          <p className="font-bold">All Projects</p>
        </div>
        <div className="bg-white shadow rounded-xl p-8 text-center">
          <img className="mb-4 w-12 h-12 ml-20" src={image3} alt="" />
          <p className="font-extrabold text-[#9A9CA5]">Construction</p>
        </div>
        <div className="bg-white shadow rounded-xl p-8 text-center">
          <img className="mb-4 w-12 h-12 ml-20" src={image3} alt="" />
          <p className="font-extrabold text-[#9A9CA5]">Project Development</p>
        </div>
        <div className="bg-white shadow rounded-xl p-8 text-center">
          <img className="mb-4 w-12 h-12 ml-20" src={image4} alt="" />
          <p className="font-extrabold text-[#9A9CA5]">Interior Design</p>
        </div>
        <div className="bg-white shadow rounded-xl p-8 text-center">
          <img className="mb-4 w-12 h-12 ml-20" src={image3} alt="" />
          <p className="font-extrabold text-[#9A9CA5]">Repairs</p>
        </div>
      </div>
      <div className="w-[90%] grid grid-cols-3 gap-8 m-auto mb-10">
        {users.map((e) => {
          return (
            <div className="text-center rounded-xl shadow-2xl">
              {e.images.slice(0, 1).map((img) => {
                return (
                  <img
                    className="w-full h-80 mb-3"
                    src={`${urlImage}/${img.imageName}`}
                    alt=""
                  />
                );
              })}
              <h1 className="text-[#1E212C] font-bold text-xl mb-2.5">
                {e.name}
              </h1>
              <p className="text-[#787A80] mb-4 font-semibold">
                {e.description}
              </p>
              <Link to={`/info/${e.id}`}>
                <button className="text-[#FF5A30] bg-white border rounded-xl py-3 px-8 font-bold mb-6 border-[#FF5A30]">
                  View Project
                </button>
              </Link>
            </div>
          );
        })}
      </div>
      <div className="flex mb-20 items-center justify-center gap-3">
        <img src={image6} alt="" />
        <p className="text-[#424551] font-extrabold ">Load more</p>
      </div>
      <section className="bg-[#F4F5F6] py-18 mb-30">
        <div className="flex items-center justify-between w-[90%] m-auto ">
          <div className="">
            <h1 className="text-[#1E212C] font-bold text-5xl mb-10">
              What our clients are saying
            </h1>
            <img className="mb-6" src={image7} alt="" />
            <p className="text-[#424551] font-semibold mb-6">
              Ipsum aute sunt aliquip aute et occaecat. Anim minim do cillum
              eiusmod enim. <br /> Consectetur magna cillum consequat minim
              laboris cillum laboris voluptate minim <br /> proident
              exercitation ullamco.
            </p>
            <h2 className="text-[#1E212C] font-bold mb-2.5">Shawn Edwards</h2>
            <p className="text-[#787A80]">Position, Company name</p>
          </div>
          <img src={imageSction} alt="" />
        </div>
      </section>
      <div className="w-[90%] m-auto mb-20">
        <h1 className="text-[#1E212C] font-bold mb-10 text-5xl text-center">
          Our clients
        </h1>
        <div className="grid items-center grid-cols-6 gap-32">
          <img className="w-30" src={image8} alt="" />
          <img className="w-30" src={image9} alt="" />
          <img className="w-30" src={image10} alt="" />
          <img className="w-30" src={image11} alt="" />
          <img className="w-30" src={image8} alt="" />
          <img className="w-30" src={image12} alt="" />
        </div>
      </div>
    </div>
  );
};

export default Work;
