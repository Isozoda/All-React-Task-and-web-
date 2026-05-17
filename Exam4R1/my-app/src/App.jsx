import React from "react";
import { BrowserRouter, Route, Routes } from "react-router";
import Layout from "./page/Layout";
import About from "./page/About";
import Contacts from "./page/Contacts";
import Home from "./page/home";
import InfoPage from "./page/info";
import Dostavka from "./page/dostavka";
import Payment from "./page/payment";
import Products from "./page/products";
import Postavchikom from "./page/Postavchikom";
import Katalog from "./page/katalog";
import Korzina from "./page/korzina";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route path="/about" element={<About />} />
          <Route path="/contacts" element={<Contacts />} />
          <Route path="/dostavka" element={<Dostavka />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/products" element={<Products />} />
          <Route path="/postavshikom" element={<Postavchikom />} />
          <Route path="info/:id" element={<InfoPage />} />
          <Route path="/katalog" element={<Katalog />} />
          <Route path="/korzina" element={<Korzina />} />
          <Route index element={<Home />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
