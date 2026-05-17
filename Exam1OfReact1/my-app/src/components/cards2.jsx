import React from "react";

const Cards2 = ({img, text}) => {
  return (
    <div className="shadow-2xl">
      <img className="mb-5 w-full" src={img} alt="" />
      <div className="p-5">
        <h3 className="text-[#0D233B] text-2xl mb-3 font-bold">{text}</h3>
        <p className="text-[#279A59] text-[16px] font-bold">Подробнее</p>
      </div>
    </div>
  );
};

export default Cards2;
