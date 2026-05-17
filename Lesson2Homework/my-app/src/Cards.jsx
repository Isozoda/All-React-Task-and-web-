import React from "react";
import Icon3 from "./assets/icon (3).png";

const Cards = () => {
  return (
    <div>
      <div className="box1">
        <img style={{marginBottom: "18px"}} src={Icon3} alt="" />
        <h4>Best Services</h4>
        <p style={{color: "#858EAD", fontSize: "16px"}}>
          Nullam senectus porttitor in <br />
          eget. Eget rutrum leo interdum.
        </p>
      </div>
    </div>
  );
};

export default Cards;
