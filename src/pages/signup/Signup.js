import { React ,useState } from "react";
import styles from './Signup.module.css';
import budget from '../../static/budget.jpg';
import axios from 'axios';
import { useDispatch } from "react-redux";
import { setCredential } from "../../App/features/AuthSlice";
const Signup = ({onToggle}) => {
  const [form, setForm] = useState({
    email: "",
    password: "",
    c_password: "",
  });
const dispatch=useDispatch();

const handleSignup = async (e) => {
  e.preventDefault();

  if (!form.email.includes("@") || form.email.trim().length < 4) {
    alert("Please enter a valid email");
    return;
  }
  if (form.password.length < 6) {
    alert("Password must be at least 6 characters long");
    return;
  }
  if (form.password !== form.c_password) {
    alert("Passwords do not match");
    return;
  }

  try {
    const response = await axios.post(
      "https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=AIzaSyA2qhOy8bDx6bHrTidFpJoRmk5sIwuarr4",
      {
        email: form.email,
        password: form.password,
        returnSecureToken: true,
      },
      {
        headers: { "Content-Type": "application/json" },
      }
    );

    console.log("Signup Response:", response.data);
    alert("Signup successful ✅");
    dispatch(setCredential({
        token:response.data.idToken,
        email:response.data.email,
    }))

    localStorage.setItem("token", response.data.idToken);
    localStorage.setItem("email", response.data.email);
  } catch (err) {
    console.error("Signup Error:", err.response?.data || err.message);
    alert(err.response?.data?.error?.message || "Signup failed ❌");
  }

  setForm({
    email: "",
    password: "",
    c_password: "",
  });
};

  return (
   <div className={styles.main}>
    <div>
      <form onSubmit={(e) => handleSignup(e)}>
        <h1>SignUp</h1>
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
        <input
          type="password"
          placeholder="Confirm Password"
          name="c_password"
          value={form.c_password}
          onChange={(e) => setForm({ ...form, c_password: e.target.value })}
        />
        <button type="submit">SignUp</button>
      </form>
      <p>Have an Account? <span onClick={onToggle}>Login </span> </p>
    </div>
    <img src={budget}   style={{ width: '100vh', height: '100vh' }}  alt="" />
    </div>
  );
};

export default Signup;
