import { useState } from "react";
import "./Home.css";
import { useNavigate } from "react-router-dom";

function Home() {
  const [text, setText] = useState("");
  const [displayText, setDisplayText] = useState("");
  const navigate = useNavigate();

  const buttonPress = () => {
    setDisplayText(text);
  };

  return (
    <div id ="home">
      <h1>Input Text: {displayText}</h1>
      <input
        placeholder="Type text here"
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="inputBox"
      />
      <button className="button" onClick={buttonPress}>
        Display the text
      </button>
       <button onClick={() => navigate("/about")}>
      Go to About
    </button>
    </div>
  );
}

export default Home;
