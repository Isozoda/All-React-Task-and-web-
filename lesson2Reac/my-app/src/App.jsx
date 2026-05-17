import React from "react";
import "./App.css";
import Logo from "./assets/IMAGE - 2026-02-06T150936.040.png";
import Logo5 from "./assets/Frame - 2026-02-06T165855.862.png";
import Logo7 from "./assets/IMAGE - 2026-02-06T171854.706.png";
import Logo8 from "./assets/IMAGE - 2026-02-06T171956.017.png";
import Logo9 from "./assets/Logo-Group-8.png";
import Logo10 from "./assets/IMAGE - 2026-02-06T172132.145.png";
import Card from "./card";
import Background from "./background";

const App = () => {
  return (
    <div className="AllBox">
      <header className="headers">
        <img src={Logo} alt="" />
        <div className="boxText">
          <p>Business areas</p>
          <p>Featured images</p>
          <p>Gear cage</p>
          <p>Contact</p>
          <button className="butt">Get template</button>
        </div>
      </header>
      <section className="Background">
        <div className="textt">
          <p>Photographer & Filmmaker</p>
          <h1>Aperture Studios</h1>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
            varius enim in eros elementum tristique. Duis cursus, mi quis
            viverra ornare, eros dolor interdum nulla, ut commodo diam libero
            vitae erat. Aenean faucibus nibh et justo cursus id rutrum lorem
            imperdiet. Nunc ut sem vitae risus tristique posuere.
          </p>
        </div>
      </section>
      <section className="card">
        <h1>What we do.</h1>
        <p>The areas that we're specialized in.</p>
        <div className="BOxs">
          <Card />
          <Card />
          <Card />
          <Card />
        </div>
      </section>
      <Background />
      <section className="section6">
        <div className="textss">
          <h3>The Gear cage</h3>
          <h2>The tools that we use.</h2>
          <p style={{ marginBottom: "30px" }}>
            The say that "no place is boring if you've had a good night's sleep
            and <br /> have a pocket full of unexposed film". While we don't
            shoot (a lot) of film <br /> these days — these are the tools that
            we actually use everyday to <br /> capture the amazing things around
            us.
          </p>
          <button className="buttt">Check it out</button>
        </div>
        <img src={Logo5} alt="" />
      </section>
      <Background />
      <section className="textSection">
        <h1>Past clients</h1>
        <p>Trusted by your favourite companies</p>
        <div className="boxFLexImg">
          <img src={Logo7} alt="" />
          <img src={Logo8} alt="" />
          <img src={Logo9} alt="" />
          <img src={Logo10} alt="" />
        </div>
      </section>
      <Background />
      <section className="textsss">
        <h1>
          Need help with photography <br /> or videography?
        </h1>
        <h4>We're here for you!</h4>
        <button className="buttt">Get in touch</button>
      </section>
      <footer className="footer">
        <div className="firstSections">
          <div className="sutun1">
            <img style={{ marginBottom: "25px" }} src={Logo} alt="" />
            <p>Photographers & videographers capturing the world around us.</p>
          </div>
          <div className="sutun2">
            <h3>Business areas</h3>
            <p>Product Photography</p>
            <p>Architecture Photography</p>
            <p>Drone Photography</p>
            <p>Wildlife Photography</p>
          </div>
          <div className="sutun2">
            <h3>Pages</h3>
            <p>Gear cage</p>
            <p>Featured images</p>
            <p>Contact</p>
            <p>Style guide</p>
            <p>Instructions</p>
            <p>Changelog</p>
          </div>
        </div>
        <div className="secondSection">
          <div className="texth1">
            <h3 style={{marginBottom: "25px", fontSize: "30px"}}>Subscribe to our newsletter</h3>
            <p>Read about all the things we do.</p>
          </div>
          <input style={{backgroundColor: "white", borderRadius: "12px", padding: "16px", width: "358px"}} type="text" />
        </div>
      </footer>
    </div>
  );
};

export default App;
