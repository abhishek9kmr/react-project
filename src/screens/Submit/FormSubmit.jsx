import { useLocation } from "react-router-dom";
import "./FormSubmit.css"
import { useState } from "react";
const FormSubmit =()=>{
    const location = useLocation();
    const data = location.state || "No data";
    const [formData, setFormData] = useState({
        name: "",
        age: "",
        designation: ""
    })
    const submit =()=>{
        console.log(formData);
    };
    return(<div id="container">
    <h1>Hello {data}</h1>
    <form onSubmit={submit} className="form">
        <input 
        className="input"
        type="text"
        value={formData.name}
        onChange={(e)=> setFormData({...formData, name: e.target.value})}
        />
        <input
        className="input"
        type="text"
        value={formData.age}
        onChange={(e)=>setFormData({...formData, age: e.target.value})}
        />
        <input 
        className="input"
        type="text"
        value={formData.designation}
        onChange={(e)=>setFormData({...formData, designation: e.target.value})}
        />
        <button type="submit" className="btn">
            Button
        </button>

    </form>
    </div>)
}

export default FormSubmit;