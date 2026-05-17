import React, { useState } from "react";
import UserTable1 from "./components/userTable1";
import UserTable2 from "./components/userTable2";
import UserTable3 from "./components/userTable3";

const App = () => {
  return (
    <>
      <section className="mb-62">
        <UserTable1 />
      </section>
      <section className="mb-62">
        <UserTable2 />
      </section>
      <section className="mb-20">
        <UserTable3 />
      </section>
    </>
  );
};

export default App;
