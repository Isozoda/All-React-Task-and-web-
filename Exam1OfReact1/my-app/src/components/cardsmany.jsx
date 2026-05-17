import React from "react";
import toiletImage from "../assets/image 4 (1).png";

const Cardsmany = () => {
  return (
    <div className="bg-[#F4F6FA] p-10 rounded-3xl text-[#0D233B]">
      <img className="mb-5" src={toiletImage} alt="" />
      <h3 className="text-4xl font-bold mb-5">МРТ</h3>
      <p>1.5 тесла / до 200 кг</p>
      <p>3D/4D запись исследования</p>
      <p>МР маммография</p>
      <p>МРТ всего тела за 1.5 часа</p>
      <p>МРТ всего тела за 1.5 часа</p>
    </div>
  );
};

export default Cardsmany;
