import React from "react";
import icon1 from "#/Icon (6).png";
import icon2 from "#/Icon (7).png";
import computerImage from "#/Image - 2026-02-07T212047.975.png";

export const Cardmany = () => {
  return (
    <div className="boxcard">
      <img src={icon1} alt="" />
      <div className="textsison">
        <h4>Members, Friends</h4>
        <p>
          Members, Friends Connection ( like <br />
          followers ), Private Message{" "}
        </p>
      </div>
    </div>
  );
};

export const Cardmany2 = () => {
  return (
    <div className="boxcard">
      <img src={icon2} alt="" />
      <div className="textsison">
        <h4>Groups</h4>
        <p>
          Your users can create groups to let other <br />
          users to join and talk
        </p>
      </div>
    </div>
  );
};

export const Cardmany3 = () => {
  return (
    <div className="computerBox">
      <img src={computerImage} alt="" />
      <h3>
        It Does Not Matter Hows <br />
        Slowly go as Long
      </h3>
      <span className="spannn">Continue Reading</span>
    </div>
  );
};
