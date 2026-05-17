import React from "react";

const Card = ({name, p,style, img}) => {
  return (
    <>
      <div style={style} className="flex mb-20 items-center gap-30 justify-between">
        <img src={img} alt="" />
        <div className="">
          <h1 className="text-[#000000] font-bold text-4xl mb-6 ">
            {name}
          </h1>
          <p className="text-[#292D32] w-[75%] text-xl font-bold mb-6">
            {p}
          </p>
          <span className="text-[#292D32] hover:text-purple-600 font-bold ">→ Read More</span>
        </div>
      </div>
    </>
  );
};

export default Card;
