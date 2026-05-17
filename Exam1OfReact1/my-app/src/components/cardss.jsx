import React from "react";
import img6 from "../assets/monitoring 1.png";

const Cardss = () => {
  return (
    <div className="bg-[#24BFD0] text-white py-4 px-15 rounded-2xl">
      <div className="flex gap-5 items-center">
        <img className="p-5 rounded-[50%] bg-white" src={img6} alt="" />
        <p>
          Отлично оборудованные <br />
          операционные
        </p>
      </div>
    </div>
  );
};

export default Cardss;
