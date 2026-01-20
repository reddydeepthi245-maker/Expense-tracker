import { useEffect, useState } from "react";

export default function ExpenseList() {
  const [expenses, setExpenses] = useState([]);
  const [editId, setEditId] = useState(null);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("expenses")) || [];
    setExpenses(data);
  }, []);

  const deleteExpense = (id) => {
    const updated = expenses.filter(e => e.id !== id);
    localStorage.setItem("expenses", JSON.stringify(updated));
    setExpenses(updated);
  };

  const startEdit = (expense) => {
    setEditId(expense.id);
    setTitle(expense.title);
    setAmount(expense.amount);
  };

  const saveEdit = (id) => {
    const updated = expenses.map(e =>
      e.id === id ? { ...e, title, amount: Number(amount) } : e
    );
    localStorage.setItem("expenses", JSON.stringify(updated));
    setExpenses(updated);
    setEditId(null);
  };

  return (
    <div className="card">
      <h2>Expenses</h2>
      {expenses.length === 0 && <p>No expenses added</p>}

      {expenses.map(e => (
        <div key={e.id} className="row">
          {editId === e.id ? (
            <>
              <input value={title} onChange={ev => setTitle(ev.target.value)} />
              <input value={amount} onChange={ev => setAmount(ev.target.value)} />
              <button onClick={() => saveEdit(e.id)}>Save</button>
            </>
          ) : (
            <>
              <span>{e.title}</span>
              <span>₹{e.amount}</span>
              <button onClick={() => startEdit(e)}>Edit</button>
              <button onClick={() => deleteExpense(e.id)}>Delete</button>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

 