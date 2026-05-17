import React from "react";
import "./App.css";
import Img1 from "#/logo (13).png";
import Img2 from "#/Iamge.png";
import Img3 from "#/gridimage1.png";
import Img4 from "#/gridimage2.png";
import Img5 from "#/gridimage3.png";
import Img7 from "#/image 288.png";
import Img8 from "#/image 289.png";
import phoneImg from "#/mobile muckup.png";
import logoBlack from "#/logo (14).png";
import logoFace from "#/Social icon.png";

import Card from "%/card";
import { Cardmany } from "%/cardmany";
import { Cardmany2 } from "%/cardmany";
import { Cardmany3 } from "%/cardmany";
import Personcard from "%/Personcard";

const App = () => {
  return (
    <div>
      <header className="headers">
        <img src={Img1} alt="" />
        <div className="texts">
          <p>Home</p>
          <p>Community</p>
          <p>Blog</p>
          <p>Events</p>
        </div>
        <input className="search" type="text" placeholder="🔍 Search Hare..." />
      </header>
      <div className="boxFlex1">
        <div className="leftBox">
          <span className="span">Netbook community</span>
          <h1>
            Your Solutions For <br />
            Community!
          </h1>
          <p>
            More than 2 billion people in over countries use socibook <br />
            to stay in touch with friends & family.
          </p>
          <div className="boxFLexOfButton">
            <button className="aboutButton">About More</button>
            <button className="invite">Invite Friend</button>
          </div>
        </div>
        <img src={Img2} alt="" />
      </div>
      <section className="section2">
        <div className="leftBox">
          <span>Whats Netboks?</span>
          <h2>
            Why Join to Netbook <br />
            Social Network?
          </h2>
          <p>
            Recent surveys have indicated that small businesses <br />
            recognise the need they have to connect with <br />
            consumer.
          </p>
          <div className="li">
            <div className="radioFlex">
              <input type="radio" />
              <p>Groups</p>
            </div>
            <div className="radioFlex">
              <input type="radio" />
              <p>Messages</p>
            </div>
            <div className="radioFlex">
              <input type="radio" />
              <p>Share</p>
            </div>
          </div>
        </div>
        <div className="gridBox">
          <img className="grid1" src={Img3} alt="" />
          <img className="grid2" src={Img4} alt="" />
          <img className="grid2" src={Img5} alt="" />
        </div>
      </section>
      <section className="sections3">
        <Card />
        <Card />
        <div className="leftBox">
          <span>Our Achievement</span>
          <h2>
            We are Connecting <br />
            You The Digital Life.
          </h2>
          <p>
            The scope the Social Media becomes crucial Is <br />
            helps the business to directly engage with their <br />
            needs and wants.
          </p>
          <button className="discover">Discover me</button>
        </div>
      </section>
      <section className="textss">
        <span className="spann">Our Communite</span>
        <h1>Community Main Feature</h1>
        <p className="p">
          The wise man therefore always holds in these matters <br />
          to this principle of selection.
        </p>
        <section className="gridBoxFlex">
          <Cardmany />
          <Cardmany2 />
          <Cardmany2 />
          <Cardmany />
          <Cardmany />
          <Cardmany2 />
        </section>
      </section>
      <section className="text texttt">
        <span className="spann">Valuable Team</span>
        <h1>Our Active Members</h1>
        <p className="p">
          when an unknown printer took a galley of type and meeting <br />
          fari scrambled it.
        </p>
        <div className="buttons3">
          <p style={{ marginLeft: "20px" }}>Newst</p>
          <p>Popular</p>
          <button className="discover">Active</button>
        </div>
        <div className="gridBoxs3">
          <Personcard />
          <Personcard />
          <Personcard />
          <Personcard />
        </div>
      </section>
      <section className="backBlue">
        <div className="leftbackBlue">
          <span className="spannn">Get Our Aplication</span>
          <h1>
            You Can Easily Find <br />
            This App…!
          </h1>
          <p>
            I say chap that’s suing lavatory chip shop <br />
            gosh off his smashing boot are you taking <br />
            the piss posh loo brilliant.
          </p>
          <div className="imgButton">
            <img src={Img7} alt="" />
            <img src={Img8} alt="" />
          </div>
        </div>
        <img className="mobile" src={phoneImg} alt="" />
      </section>
      <section className="section6">
        <span className="spannn">Get Our Aplication</span>
        <h1 className="h1">Latest News</h1>
        <div className="gridBoxxs">
          <Cardmany3 />
          <Cardmany3 />
          <Cardmany3 />
        </div>
      </section>
      <footer className="footer">
        <div className="sutunns">
          <div className="sutun1ofFooter">
            <h3>Home</h3>
            <p>Home</p>
            <p>Community</p>
            <p>Events</p>
            <p>Contact</p>
          </div>
          <div className="sutun1ofFooter">
            <h3>Resources</h3>
            <p>Blog</p>
            <p>News</p>
            <p>Guides</p>
            <p>Help Center</p>
          </div>
          <div className="sutun1ofFooter">
            <h3>Community</h3>
            <p>NewsFeed</p>
            <p>Profile</p>
            <p>Friends</p>
            <p>Forums</p>
          </div>
          <div className="sutun1ofFooter">
            <h3>Main links</h3>
            <p>Members</p>
            <p>Activity</p>
            <p>Groups</p>
            <p>Private Group</p>
          </div>
          <div className="sutun4">
            <h3>
              Subscribe Cirkle <br />
              Newsletter
            </h3>
            <p>
              Subscribe to be the first one to know <br />
              about updates. Enter your email
            </p>
            <input className="email" type="text" placeholder="Email Address" />
          </div>
        </div>
        <div className="boxFlexfoooter">
          <p>Besnik Creative Agency.</p>
          <img src={logoBlack} alt="" />
          <img src={logoFace} alt="" />
        </div>
      </footer>
    </div>
  );
};

export default App;
