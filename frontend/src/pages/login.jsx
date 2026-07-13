import "../styles/login.css";
import api from "../api/axios";
import Button from "../components/Button";
import Input from "../components/Input";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {

const navigate = useNavigate();

const [formData, setFormData] = useState({
    email: "",
    password: "",
});
/* user type React automatically sends an event.*/
const handleChange = (e) => {/*e means event informations stored inside e*/
  /*State update*/  
  setFormData({
    /*Spread Operator*/
        ...formData,
        /*automatically knows which field changed*/
        [e.target.name]: e.target.value,/*what the user typed.*/
    });
};
const handleLogin = async (e) => {
    e.preventDefault();/*Stops the browser from refreshing the page after clicking Login.*/

    try {
        /*form-data obj*/
        const data = new URLSearchParams();

        data.append("username", formData.email);/*form_data.username*/
        data.append("password", formData.password);

        const response = await api.post("/login", data);

        /*Stores JWT inside the browser.its accept only 2 arg*/
        localStorage.setItem(
            "token",
            response.data.access_token
        );

        navigate("/dashboard");

        console.log("Login Successful");/*debugging*/
        console.log(response.data);/*Backend returns*/

    } catch (error) {
        console.log(error.response?.data || error.message);/*log fails, wro pass,email nd expi server*/
    }
};
  return (
    <div className="login-container">
      <div className="login-box">
        <h1>TaskFlow</h1>
        <p className="subtitle">
          Sign in to continue managing your tasks.
        </p>
        <form onSubmit={handleLogin}>
        <Input
            type="email"
            placeholder="Enter your email"
            name="email"
            value={formData.email}
            onChange={handleChange}
        />

        <Input
            type="password"
            placeholder="Enter your password"
            name="password"
            value={formData.password}
            onChange={handleChange}
        />
        <br /><br />
        <Button
            text="Login"
            type="submit"
            className="login-btn"
        />
      </form>
      </div>
    </div>

  );
}

export default Login;