import { useState } from "react";
import './Form.css'
import { useNavigate } from "react-router-dom";

function Form() {
  const [name, setName] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitted:", name);
    navigate("/formSub", {state: name});
  };

  const handleReset =( )=>{
    setName('');
  };

  return (
    <form onSubmit={handleSubmit} onReset={handleReset} className="form">
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter name"
      />
      <button className = "btn" type="submit">Submit</button>
      <button className = "btn" type = "reset">Reset</button>
    </form>
  );
}

export default Form;