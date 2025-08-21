import axios from "axios";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { deleteExpense, getTotalExpense } from "../App/features/ExpenseSlice";
import ExpenseItem from "./ExpenseItem";

const Expenses = ({ onEdit, reload }) => {
  const [expenseArr, setExpenseArr] = useState([]);
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchExpenseData = async () => {
      try {
        const email = localStorage.getItem("email");
        const token = localStorage.getItem("token");
        const safeEmail = email.replace(/\./g, "_");

        const resp = await axios.get(
          `https://expensesmanage-a00ae-default-rtdb.firebaseio.com/expenses/${safeEmail}.json?auth=${token}`
        );

        const data = resp.data || {};
        const loadedExpenses = Object.entries(data).map(([id, item]) => ({
          id,
          ...item,
        }));

        setExpenseArr(loadedExpenses);

        // ✅ Calculate total expense and update Redux
        const totalVal = loadedExpenses.reduce(
          (sum, exp) => sum + Number(exp.amount),
          0
        );
        dispatch(getTotalExpense({ totalVal }));
      } catch (error) {
        console.error("Error fetching expenses:", error);
      }
    };

    fetchExpenseData();
  }, [reload, dispatch]);

  const handleDelete = async (id, amount) => {
    try {
      const token = localStorage.getItem("token");
      const email = localStorage.getItem("email");
      const safeEmail = email.replace(/\./g, "_");

      await axios.delete(
        `https://expensesmanage-a00ae-default-rtdb.firebaseio.com/expenses/${safeEmail}/${id}.json?auth=${token}`
      );

      const updatedExpenses = expenseArr.filter((item) => item.id !== id);
      setExpenseArr(updatedExpenses);

      // ✅ Update Redux total after delete
      const totalVal = updatedExpenses.reduce(
        (sum, exp) => sum + Number(exp.amount),
        0
      );
      dispatch(getTotalExpense({ totalVal }));

      dispatch(deleteExpense({ amount }));
    } catch (error) {
      console.error("Error deleting expense:", error);
    }
  };

  return (
    <div
      style={{
        backgroundColor: "blueviolet",
        display: "flex",
        flexWrap: "wrap",
        gap: "16px",
        padding: "16px",
        justifyContent: "flex-start",
      }}
    >
      {expenseArr.map((ele) => (
        <ExpenseItem
          key={ele.id}
          amount={ele.amount}
          desc={ele.desc}
          category={ele.category}
          date={ele.date}
          onEdit={() => onEdit(ele)}
          onDelete={() => handleDelete(ele.id, ele.amount)}
          onAddToCart={() => console.log("added")}
        />
      ))}
    </div>
  );
};

export default Expenses;
