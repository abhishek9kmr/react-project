import { Link } from "react-router-dom";
import "./About.css";

const About = () => {
  return (
    <div id="about">
      <Link to="/">Home</Link>
      <Link to="/about">About</Link>
      <Link to="/form">Form</Link>
      <Link to= "/formSub">Form Submit</Link>
      <h1>About Page</h1>
      <div className="container">
        <div className="box">1</div>
        <div className="box">2</div>
        <div className="box">3</div>
        <div className="box">4</div>
      </div>
      <div>What is your name ?</div>
    </div>
  );
};

export default About;
