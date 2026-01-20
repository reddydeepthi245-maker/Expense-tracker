import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import SetBudget from "./pages/SetBudget";
import AddExpense from "./pages/AddExpense";
import ViewExpenses from "./pages/ViewExpenses";
import "./index.css";

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<SetBudget />} />
        <Route path="/budget" element={<SetBudget />} />
        <Route path="/add" element={<AddExpense />} />
        <Route path="/expenses" element={<ViewExpenses />} />
      </Routes>
    </>
  );
}

