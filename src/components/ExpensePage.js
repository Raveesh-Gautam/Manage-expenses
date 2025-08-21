import { useState } from "react";
import ExpenseForm from "./ExpenseForm";
import Expenses from "./Expenses";

const ExpensePage = () => {
  const [showForm, setShowForm] = useState(false);
  const [editExpense, setEditExpense] = useState(null);
  const [reload, setReload] = useState(false); 

  const handleEditClick = (expense) => {
    setEditExpense(expense);
    setShowForm(true);
  };
  const handleReload = () => {
    setReload((prev) => !prev); 
  };


  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignContent: "center",
          width: "100%",
          backgroundColor: "blueviolet",
        }}
      >
        <button
          style={{ marginBottom: "40px", marginTop: "30px" }}
          onClick={() => {
            setEditExpense(null); 
            setShowForm(true);
          }}
        >
          ➕ Add Expense
        </button>
      </div>

      {showForm && (
        <ExpenseForm
          onClose={() => setShowForm(false)}
          initialData={editExpense}
          onReload={handleReload}
        />
      )}

      <Expenses onEdit={handleEditClick} reload={reload} />
    </div>
  );
};

export default ExpensePage;
