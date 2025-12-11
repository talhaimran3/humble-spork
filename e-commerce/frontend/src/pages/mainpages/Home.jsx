//e-commerce/frontend/src/homepage/Home.jsx
import { useEffect, useState } from "react";
import API from "../../api";
import { Link } from "react-router-dom";

import "../../styles/Home.css";
import MainContainer1 from "./homepage/MainContainer1.jsx";
import MainContainer2 from "./homepage/MainContainer2.jsx";
import MainContainer3 from "./homepage/MainContainer3.jsx";
import MainContainer4 from "./homepage/MainContainer4.jsx";
import MainContainer5 from "./homepage/MainContainer5.jsx";
import MainContainer6 from "./homepage/MainContainer6.jsx";

const Home = () => {
  return (
    <div className="home-container">
      <h1 className="home-title"></h1>
      <MainContainer1 />
      <MainContainer2 />
      <MainContainer3 />
      <MainContainer4 />
      <MainContainer5 />
      <MainContainer6 />
    </div>
  );
};

export default Home;
