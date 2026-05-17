import React, { useTransition } from "react";
import image2 from "../assets/Frame 1321317056.png";
import image3 from "../assets/Frame 1321317057.png";
import image4 from "../assets/Frame 1321317056 (1).png";
import image5 from "../assets/Frame 1321317057 (1).png";

const Comp1 = () => {
  return (
    <div>
      <div className="shadow rounded-3xl mb-10 px-5">
        <div className="grid md:grid-cols-4 gap-4 mb-15">
          <img src={image2} alt="" />
          <div className="shadow mb-5 p-5">
            <h1 className="text-[#70798E] font-semibold mb-30">01</h1>
            <h1 className="text-[#203686] text-xl font-bold">
              "Торговые сети <br /> и магазины «У дома»
            </h1>
          </div>
          <img src={image3} alt="" />
          <div className="shadow p-5">
            <h1 className="text-[#70798E] font-semibold mb-30">02</h1>
            <h1 className="text-[#203686] text-xl font-bold">
              Рестораны, кафе <br /> и столовые
            </h1>
          </div>
          <div className="shadow p-5 mb-5">
            <h1 className="text-[#70798E] font-semibold mb-30">03</h1>
            <h1 className="text-[#203686] text-xl font-bold">
              Оптовикам <br /> и прозводителям
            </h1>
          </div>
          <img src={image4} alt="" />
          <div className="shadow p-5 mb-5">
            <h1 className="text-[#70798E] font-semibold mb-30">04</h1>
            <h1 className="text-[#203686] text-xl font-bold">
              HoReCa
            </h1>
          </div>
          <img src={image5} alt="" />
        </div>
      </div>
    </div>
  );
};

export default Comp1;
