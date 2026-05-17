import React from "react";
import "./App.css";
import Cards from "./Cards";
import { Service } from "./Service";
import { Service2 } from "./Service";
import CardsMany from "./CardsMany";
import ProjectBox from "./projectBox";

import Logo from "./assets/Random Symboles 3.png";
import Logo2 from "./assets/TheBox.png";
import FaceBook from "./assets/akar-icons_facebook-fill.png";
import IN from "./assets/entypo-social_linkedin-with-circle.png";
import twiter from "./assets/entypo-social_twitter-with-circle.png";
import Logo8 from "./assets/logo (9).png";
import PersonImg from "./assets/unsplash_6anudmpILw4.png";

const App = () => {
  return (
    <div className="All">
      <header className="headers">
        <div className="logoBox">
          <img src={Logo} alt="" />
          <img src={Logo2} alt="" />
        </div>
        <div className="textHeader">
          <p>Home</p>
          <p>About Us</p>
          <p>Projects</p>
          <p>Services</p>
          <span>Contact Us</span>
        </div>
      </header>
      <section className="Section1">
        <h1 className="h1">
          Building things <br />
          is our mission.
        </h1>
      </section>
      <section className="section2">
        <h1 style={{ marginBottom: "70px", fontSize: "36px" }}>
          Our Reputation
        </h1>
        <div className="boxFlex2">
          <Cards />
          <Cards />
          <Cards />
        </div>
      </section>
      <section className="SectionInImg">
        <img src={PersonImg} alt="" />
        <div className="aboutBox">
          <h1>About us</h1> <br />
          <br />
          <p style={{ fontSize: "20px" }}>
            For more than 30 years we have been delivering world-class
            construction and we’ve built many lasting relationships along the
            way. <br />
            <br />
            We’ve matured into an industry leader and trusted resource for those
            seeking quality, innovation and reliability when building in the
            U.S.
          </p>{" "}
          <br />
          <br />
          <button className="more">More on Our History</button>
        </div>
      </section>
      <section className="sections4">
        <h1>Services</h1>
        <div className="boxFlexService">
          <Service />
          <Service2 />
          <Service />
          <Service2 />
          <Service />
          <Service2 />
        </div>
      </section>
      <section className="sections6">
        <div className="allBoxFlex">
          <div className="gridBox">
            <CardsMany />
            <CardsMany />
            <CardsMany />
            <CardsMany />
          </div>
          <div className="boxTextFlex">
            <h1>
              30 Years <br /> Experience
            </h1>
            <p>
              Our company has been the <br /> leading provided construction{" "}
              <br /> services to clients throughout <br />
              the USA since 1988.
            </p>
            <button className="buttonOfContact">Contact Us</button>
          </div>
        </div>
      </section>
      <section className="SectionsBackground">
        <div className="BOXFLEX">
          <div className="teexts">
            <h3>Free consultation with exceptional quality</h3>
            <p>Just one call away: +84 1102 2703</p>
          </div>
          <button className="buttons">Get your consultation</button>
        </div>
      </section>
      <section className="Project">
        <h1>Projects</h1>
        <div className="allProjectFlex">
          <ProjectBox />
          <ProjectBox />
          <ProjectBox />
          <ProjectBox />
        </div>
        <div className="buttonFlex">
          <button className="back">← Back</button>
          <button className="next">Next →</button>
        </div>
      </section>
      <section className="FormSection">
        <h1>What can us do for you?</h1>
        <p>
          We are ready to work on a project of any complexity, <br />
          whether it’s commercial or residential.
        </p>
        <form className="FormData">
          <div className="boxFlex">
            <div className="inputSutunLeft">
              <input type="text" placeholder="Your Name*" />
              <br />
              <input type="text" placeholder="Reason for Contacting*" />
            </div>
            <div className="inputSutunLeft">
              <input type="text" placeholder="Email*" /> <br />
              <input type="text" placeholder="Phone*" />
            </div>
          </div>
          <textarea id="" placeholder="Message"></textarea>
          <p>* indicates a required field</p>
          <button type="submit" className="save">
            Submit
          </button>
        </form>
      </section>
      <footer>
        <div className="allBoxFOoterFlex">
          <div className="FooterLeft">
            <h4>
              <b style={{ color: "#2947A9" }}>Address:</b> 6391 Elgin St.
              Celina, Delaware 10299
            </h4>
            <h4>
              <b style={{ color: "#2947A9" }}>Phone:</b> 6+84 1102 2703
            </h4>
            <h4>
              <b style={{ color: "#2947A9" }}>Email:</b> hello@thebox.com
            </h4>
            <img src={Logo8} alt="" />
          </div>
          <div className="FooterRight">
            <h3>Newsletter:</h3>
            <div className="boxFlexxs">
              <input type="email" placeholder="Your email here" />
              <button type="submit" className="subscribe">Subscribe</button>
            </div>
            <h3>Social:</h3>
            <div className="iconFlex">
              <img src={FaceBook} alt="" />
              <img src={IN} alt="" />
              <img src={twiter} alt="" />
            </div>
          </div>
        </div>
        <div className="backBlue">
          <p>TheBox Company © 2022. All Rights Reserved</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
