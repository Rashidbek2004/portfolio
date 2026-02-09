import React from "react";
import Hero from "../hero/Hero";

const Home = ({ modal, setModal }) => {
  return (
    <div className="home">
      <Hero modal={modal} setModal={setModal} />
    </div>
  );
};

export default Home;
