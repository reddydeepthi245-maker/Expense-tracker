import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <h1 className="nav-title">💰 Finance Tracker</h1>

      <div className="nav-links">
        <Link to="/budget">📊 Set Budget</Link>
        <Link to="/add"> ➕ Add Expense</Link>
        <Link to="/expenses">📋 View Expenses</Link>
      </div>
    </nav>
  );
}
