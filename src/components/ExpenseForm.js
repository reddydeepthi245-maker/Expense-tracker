import { useState } from "react";

export default function ExpenseForm() {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");

  const addExpense = () => {
    if (!title || !amount) {
      alert("Fill all fields");
      return;
    }

    const expenses = JSON.parse(localStorage.getItem("expenses")) || [];
    expenses.push({
      id: Date.now(),
      title,
      amount: Number(amount)
    });

    localStorage.setItem("expenses", JSON.stringify(expenses));
    setTitle("");
    setAmount("");
    alert("Expense Added");
  };

  return (
    <div className="card">
      <h2>Add Expense</h2>
      <input
        placeholder="Expense Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <button onClick={addExpense}>Add Expense</button>
    </div>
  );
}

    