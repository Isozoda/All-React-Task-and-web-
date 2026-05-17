import React from "react";
import PersonImg2 from "./assets/icon (4).png";
import PersonImg3 from "./assets/icon (5).png";

export const Service = () => {
  return (
    <div>
      <div className="box2">
        <img src={PersonImg2} alt="" />
        <h5>Construction</h5>
      </div>
    </div>
  );
};

export const Service2 = () => {
  return (
    <div>
      <div className="box3">
        <img src={PersonImg3} alt="" />
        <h5>Renovation</h5>
      </div>
    </div>
  );
};
