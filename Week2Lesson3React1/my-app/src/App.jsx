import React, { useState } from "react";
import CardsOfhomeWork from "./components/cardsOfhomeWork";
import UserTable1 from "./components/userTable1";
import UserTable2 from "./components/userTable2";

const App = () => {
  return (
    <>
      <section className="mb-35">
        <CardsOfhomeWork />
      </section>
      <section className="mb-40">
        <UserTable1 />
      </section>
      <section className="mb-40">
        <UserTable2 />
      </section>
      <section className="text-shadow-blue-500 "></section>
    </>
  );
};

export default App;
