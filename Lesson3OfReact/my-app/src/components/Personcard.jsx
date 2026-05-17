import React from "react";
import personimage1 from "#/personimage.png";

const Personcard = () => {
  return (
    <div className="person1">
      <img className="person" src={personimage1} alt="" />
      <h3>Fahim Rahman</h3>
      <p>@Rahman</p>
    </div>
  );
};

export default Personcard;
