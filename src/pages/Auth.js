import { useState } from "react";
import { useSelector } from "react-redux";
import ExpensePage from "../components/ExpensePage";
import Header from "../components/Header";
import Home from "../components/Home";
import Login from "./login/Login";
import Signup from "./signup/Signup";
import Footer from "./Footer";

const Auth = () => {
  const [toggle, setToggle] = useState(true);
 const isLogged= useSelector((state)=>state.auth.isLoggedIn)
  const handleToggle = () => {
    setToggle((prev) => {
      if (prev) {
        return false;
      } else {
        return true;
      }
    });
  };
  if(!isLogged){
  return (
    <div>
      {toggle ? (
        <Signup onToggle={handleToggle} />
      ) : (
        <Login onToggle={handleToggle} />
      )}
    </div>
  );}
  
   return (
    <div>
         <Header />
      <Home />
      <ExpensePage />
      <Footer />
    </div>
   )
  
};

export default Auth;
