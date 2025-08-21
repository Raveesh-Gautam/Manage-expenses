import axios from "axios";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setCredential } from "../../App/features/AuthSlice";
import loginimg from "../../static/loginimg.jpg";
import styles from "../signup/Signup.module.css";

const Login = ({ onToggle }) => {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const handleLogin = async (e) => {
    e.preventDefault();
    if (!form.email.includes("@")) {
      return;
    }
    if (form.password.length < 5) {
      alert("password must be 6 character long");
    }
    try {
      const loginData = await axios.post(
        "https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=AIzaSyA2qhOy8bDx6bHrTidFpJoRmk5sIwuarr4",
        {
          email: form.email,
          password: form.password,
          returnSecureToken: true,
        },
        {
          headers: { "Content-Type": "application/json" },
        }
      );
      console.log("login success", loginData.data);
      alert("login Success");
      dispatch(
        setCredential({
          token: loginData.data.idToken,
          email: loginData.data.email,
        })
      );
    } catch (err) {
      console.error("Login Error:", err.loginData?.data || err.message);
      alert(err.loginData?.data?.error?.message || "Login failed ❌");
    }
    setForm({ email: "", password: "" });
  };

  const handleForgotPassword = (e) => {
    navigate("/forgot-password");
    console.log(e);
  };
  return (
    <div className={styles.main}>
      <div>
        <form onSubmit={(e) => handleLogin(e)}>
          <h1>Login</h1>
          <input
            type="email"
            placeholder="Email"
            name="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <input
            type="password"
            placeholder="Password"
            name="password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />

          <button type="submit">Login</button>
          <button
            onClick={(e) => handleForgotPassword(e)}
            className={styles.forgot}
          >
            Forgot Password?
          </button>
        </form>
        <p>
          Don't have an Account? <span onClick={onToggle}>Signup</span>
        </p>
      </div>
      <img src={loginimg} style={{ width: "100vh", height: "100vh" }} alt="" />
    </div>
  );
};

export default Login;
