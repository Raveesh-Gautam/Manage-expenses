import { useDispatch, useSelector } from "react-redux";
import { logout } from "../App/features/AuthSlice";
import styles from "./Header.module.css";
const Header = () => {
  const dispatch = useDispatch();
  const totalExpense = useSelector((state) => state.expenses.totalExpense);
  const handleLogout = () => {
    dispatch(logout());
  };
  const email = localStorage.getItem("email");
  return (
    <header className={styles.header}>
      <div className={styles.welcome}>Welcome, {email}</div>
      {totalExpense >= 10500 && (
        <button className={styles.premium}>🌟 Premium</button>
      )}

      {/* <div className={styles.cart}>
        <img src={cartIcon} alt="Cart" />
        <span>12</span>
      </div> */}

      <button className={styles.logout} onClick={handleLogout}>
        Logout
      </button>
    </header>
  );
};

export default Header;
