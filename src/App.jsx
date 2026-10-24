import { useEffect, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import initialExpenses from "./data/expenses";
import Dashboard from "./pages/Dashboard/Dashboard";
import AddExpense from "./pages/AddExpense/AddExpense";
import Reports from "./pages/Reports/Reports";
import Login from "./pages/Login/Login";
import Navbar from "./components/Navbar/Navbar";
import ConfirmModal from "./components/ConfirmModal/ConfirmModal";

import "./App.css";

const App = () => {
  // 1. Load expenses from localStorage
  const savedExpenses = localStorage.getItem("expenses");

  const parsedExpenses = savedExpenses
    ? JSON.parse(savedExpenses)
    : initialExpenses;

  // 2. State
  const [expenses, setExpenses] = useState(parsedExpenses);

  const [editingExpense, setEditingExpense] = useState(null);

  const [showModal, setShowModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedMonth, setSelectedMonth] = useState("");
  const [selectedYear, setSelectedYear] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const [sortOption, setSortOption] = useState("");

  const location = useLocation();

  // 3. Effects

  useEffect(() => {
    if (location.pathname !== "/") {
      setEditingExpense(null);
    }
  }, [location.pathname]);

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  // 4. Handlers(functions)

  const confirmDelete = () => {
    setExpenses((prev) => prev.filter((expense) => expense.id !== deleteId));
    setShowModal(false);
    setDeleteId(null);
  };
  const handleDeleteClick = (id) => {
    setDeleteId(id);
    setShowModal(true);
  };
  const cancelDelete = () => {
    setShowModal(false);
    setDeleteId(null);
  };

  const handleDeleteAll = () => {
    const result = window.confirm("Are you sure want to delete all expenses?");
    if (result) {
      setExpenses([]);
    }
  };

  const addExpenseHandler = (expense) => {
    if (editingExpense) {
      setExpenses((prev) =>
        prev.map((exp) => (exp.id === expense.id ? expense : exp)),
      );
      setEditingExpense(null);
    } else {
      setExpenses((prevExpenses) => [...prevExpenses, expense]);
    }
  };

  const editExpenseHandler = (id) => {
    const exp = expenses.find((e) => e.id === id);
    setEditingExpense(exp);
  };

  const handleCancelEdit = () => {
    setEditingExpense(null);
  };

  // 5. Filter Logic

  const filteredExpenses = expenses.filter((expense) => {
    const expenseDate = new Date(expense.date);

    const monthMatch =
      selectedMonth === "" ||
      expenseDate.getMonth() + 1 === parseInt(selectedMonth, 10);

    const yearMatch =
      selectedYear === "" ||
      expenseDate.getFullYear() === parseInt(selectedYear, 10);

    const categoryMatch =
      selectedCategory === "" || expense.category === selectedCategory;

    const searchMatch =
      searchTerm === "" ||
      expense.title.toLowerCase().includes(searchTerm.toLowerCase());

    return monthMatch && categoryMatch && yearMatch && searchMatch;
  });

  const sortedExpenses = [...filteredExpenses].sort((a, b) => {
    if (sortOption === "amount-low") {
      return a.amount - b.amount;
    }
    if (sortOption === "amount-high") {
      return b.amount - a.amount;
    }
    if (sortOption === "date-new") {
      return new Date(b.date) - new Date(a.date);
    }
    if (sortOption === "date-old") {
      return new Date(a.date) - new Date(b.date);
    }
    return 0;
  });

  // 6. JSX

  return (
    <>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            <Dashboard
              expenses={sortedExpenses}
              totalExpenses={expenses}
              onAddExpense={addExpenseHandler}
              onDeleteExpense={handleDeleteClick}
              onDeleteAllExpenses={handleDeleteAll}
              onEditExpense={editExpenseHandler}
              editingExpense={editingExpense}
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              selectedMonth={selectedMonth}
              setSelectedMonth={setSelectedMonth}
              selectedYear={selectedYear}
              setSelectedYear={setSelectedYear}
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              sortOption={sortOption}
              setSortOption={setSortOption}
              onCancelEdit={handleCancelEdit}
            />
          }
        />
        <Route
          path="/add"
          element={<AddExpense onAddExpense={addExpenseHandler} />}
        />
        <Route path="/reports" element={<Reports expenses={expenses} />} />
        <Route path="/login" element={<Login />} />
      </Routes>
      <ConfirmModal
        show={showModal}
        onConfirm={confirmDelete}
        onCancel={cancelDelete}
      />
    </>
  );
};

export default App;
