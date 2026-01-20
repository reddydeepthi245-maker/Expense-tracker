import { useEffect, useState } from "react";

export default function Budget() {
  const [budget, setBudget] = useState("");

  useEffect(() => {
    const savedBudget = localStorage.getItem("budget");
    if (savedBudget) setBudget(savedBudget);
  }, []);

  const expenses = JSON.parse(localStorage.getItem("expenses")) || [];
  const totalExpense = expenses.reduce((sum, e) => sum + e.amount, 0);
  const balance = (budget || 0) - totalExpense;

  const handleBudgetChange = (e) => {
    setBudget(e.target.value);
    localStorage.setItem("budget", e.target.value);
  };

  return (
    <div className="budget-container">
      <h2 className="budget-title">Budget Overview</h2>

      {/* Input Card */}
      <div className="budget-card input-card">
        <label>Total Budget (₹)</label>
        <input
          type="number"
          placeholder="Enter your total budget"
          value={budget}
          onChange={handleBudgetChange}
        />
      </div>

      {/* Summary Cards */}
      <div className="budget-summary">
        <div className="budget-card expense-card">
          <h4>Total Expense</h4>
          <p>₹{totalExpense}</p>
        </div>

        <div className="budget-card balance-card">
          <h4>Balance</h4>
          <p>₹{balance}</p>
        </div>
      </div>
    </div>
  );
}
