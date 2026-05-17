import React from "react";
import { BrowserRouter, Route, Routes } from "react-router";
import Layout from "./page/Layout";
import About from "./page/About";
import Contacts from "./page/Contacts";
import Home from "./page/home";
import Services from "./page/Services";
import Work from "./page/Work";
import InfoPage from "./page/info";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contacts />} />
          <Route path="/service" element={<Services />} />
          <Route path="/work" element={<Work />} />
          <Route path="info/:id" element={<InfoPage />} />
          <Route index element={<Home />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
