import React from "react";

const Cards = ({name, p1, p2, img}) => {
  return (
    <div className="flex justify-between items-center">
      <div className="">
        <h1 className="text-5xl mb-5 font-extrabold">{name}</h1>
        <p className="w-[90%] mb-5">
          {p1}
        </p>
        <p className="w-[90%] mb-5">
          {p2}
        </p>
      </div>
      <img src={img} alt="" />
    </div>
  );
};

export default Cards;
