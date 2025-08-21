import axios from "axios";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import { logout, setCredential } from "./App/features/AuthSlice";
import Auth from "./pages/Auth";
import Forgot from "./pages/Forgot";

const App = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const verifyToken = async () => {
      const token = localStorage.getItem("token");
      const email = localStorage.getItem("email");

      if (!token) return;

      try {
        await axios.post(
          `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=AIzaSyA2qhOy8bDx6bHrTidFpJoRmk5sIwuarr4`,
          { idToken: token }
        );

        dispatch(
          setCredential({
            token,
            email,
          })
        );
      } catch (error) {
        console.error("Invalid or expired token:", error);
        dispatch(logout());
      }
    };

    verifyToken();
  }, [dispatch]);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Auth />} />
        <Route path="/forgot-password" element={<Forgot />} />
      </Routes>
    </Router>
  );
};

export default App;
