import axios from "axios";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { addExpense, updateExpense } from "../App/features/ExpenseSlice";
import styles from "./ExpenseForm.module.css";

const ExpenseForm = ({ onClose, initialData, onReload }) => {
  const dispatch = useDispatch();
  const [expense, setExpense] = useState(
    initialData || { amount: 0, desc: "", category: "", date: "" }
  );

  const handleExpense = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    const email = localStorage.getItem("email");
    const safeEmail = email.replace(/\./g, "_"); 

    try {
      if (initialData) {
        // Update existing expense
        await axios.put(
          `https://expensesmanage-a00ae-default-rtdb.firebaseio.com/expenses/${safeEmail}/${initialData.id}.json?auth=${token}`,
          { ...expense }
        );

        dispatch(
          updateExpense({
            oldAmount: Number(initialData.amount),
            newAmount: Number(expense.amount),
          })
        );
        alert("Expense updated ✅");
      } else {
        // Add new expense
        await axios.post(
          `https://expensesmanage-a00ae-default-rtdb.firebaseio.com/expenses/${safeEmail}.json?auth=${token}`,
          { ...expense }
        );

        dispatch(addExpense({ amount: Number(expense.amount) }));
        alert("Expense added ✅");
      }
      onClose();
      onReload();
    } catch (err) {
      console.error("Error adding/updating expense:", err);
    }
  };

  return (
    <div className={styles.container}>
      <form onSubmit={handleExpense} className={styles.form}>
        <input
          type="number"
          placeholder="Amount"
          name="amount"
          value={expense.amount}
          onChange={(e) => setExpense({ ...expense, amount: e.target.value })}
          className={styles.input}
        />
        <input
          type="text"
          placeholder="Description"
          name="desc"
          required
          value={expense.desc}
          onChange={(e) => setExpense({ ...expense, desc: e.target.value })}
          className={styles.input}
        />
        <select
          name="category"
          value={expense.category}
          onChange={(e) => setExpense({ ...expense, category: e.target.value })}
          className={styles.select}
        >
          <option value="">Select Category</option>
          <option value="Food">Food</option>
          <option value="Petrol">Petrol</option>
          <option value="Salary">Salary</option>
          <option value="Wine">Wine</option>
        </select>
        <input
          type="date"
          placeholder="Date"
          name="date"
          required
          value={expense.date}
          onChange={(e) => setExpense({ ...expense, date: e.target.value })}
          className={styles.input}
        />
        <button type="submit" className={styles.button}>
          {initialData ? "Update Expense" : "Add Expense"}
        </button>
        <button type="button" onClick={onClose} className={styles.button}>
          Cancel
        </button>
      </form>
    </div>
  );
};

export default ExpenseForm;
