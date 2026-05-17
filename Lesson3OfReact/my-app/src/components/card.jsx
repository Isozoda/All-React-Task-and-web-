import React from "react";
import star from "#/Star.png";
import github from "#/Ellipse 14.png";

const Card = () => {
  return (
    <div className="box1">
      <div className="boxFlexstar">
        <img src={star} alt="" />
        <h5>4.8 Rating</h5>
      </div>
      <div className="boxflex22">
        <img src={github} alt="" />
        <p>Best of 2021 on Github</p>
      </div>
      <p className="p">
        More than 2 billion we people over <br />
        countries use socibooks we to stay <br />
        in touch with friends.
      </p>
      <span className="span">Go To Awards</span>
    </div>
  );
};

export default Card;
