import { Link } from "react-router-dom";
import Header from "../Components/shared/Header.jsx";
import Footer from "../Components/shared/Footer.jsx";
import Hero from "../Components/Hero.jsx";
import Jobs from "./Jobs/Jobs.jsx";
function Homepage() {
  return (
    <>
    <Hero />
    <Jobs />

    </>
  );
}

export default Homepage;
