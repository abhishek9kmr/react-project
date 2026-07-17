import { Routes, Route } from "react-router-dom";
import Home from "./screens/Home";
import About from "./screens/About";
import Form from "./screens/Form";
import FormSubmit from "./screens/Submit/FormSubmit";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/form" element={<Form />} />
      <Route path= "/formSub" element={<FormSubmit />} />
    </Routes>
  );
}

export default App;