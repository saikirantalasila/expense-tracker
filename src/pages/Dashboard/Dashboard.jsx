import ExpenseSummary from "../../components/ExpenseSummary/ExpenseSummary";
import ExpenseCategoryFilter from "../../components/ExpenseFilter/ExpenseCategoryFilter";
import ExpenseDateFilter from "../../components/ExpenseFilter/ExpenseDateFilter";
import ExpenseForm from "../../components/ExpenseForm/ExpenseForm";
import ExpenseList from "../../components/ExpenseList/ExpenseList";
import "./Dashboard.css";
const Dashboard = ({
  expenses,
  totalExpenses,
  onAddExpense,
  onDeleteExpense,
  onDeleteAllExpenses,
  onEditExpense,
  editingExpense,
  selectedCategory,
  setSelectedCategory,
  selectedMonth,
  setSelectedMonth,
  selectedYear,
  setSelectedYear,
  searchTerm,
  setSearchTerm,
  sortOption,
  setSortOption,
  onCancelEdit,
}) => {
  const handleClearAll = () => {
    setSelectedCategory("");
    setSelectedMonth("");
    setSelectedYear("");
    setSearchTerm("");
    setSortOption("");
  };
  const handleExportCsv = () => {
    if (expenses.length === 0) {
      alert("No expenses available to export!");
      return;
    }
    const headers = ["Title", "Amount", "Category", "Date"];
    const rows = expenses.map((expense) => [
      expense.title,
      expense.amount,
      expense.category,
      expense.date,
    ]);
    const csvContent = [headers, ...rows]
      .map((row) => row.join(","))
      .join("\n");

    const blob = new Blob(["\uFEFF" + csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "expense-reports.csv";
    link.click();

    setTimeout(() => {
      URL.revokeObjectURL(url);
    }, 1000);
  };
  return (
    <div className="dashboard">
      <h1 className="dashboard-title">Dashboard</h1>
      <ExpenseSummary expenses={expenses} />
      <div className="dashboard-filters">
        <ExpenseCategoryFilter
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
        />
        <ExpenseDateFilter
          selectedMonth={selectedMonth}
          setSelectedMonth={setSelectedMonth}
          selectedYear={selectedYear}
          setSelectedYear={setSelectedYear}
        />
        <div className="search-filter">
          <label htmlFor="expense-search">Search:</label>
          <input
            id="expense-search"
            type="text"
            placeholder="search expenses..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="sort-filter">
          <label htmlFor="sort-expenses">Sort:</label>
          <select
            id="sort-expenses"
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value)}
          >
            <option value="">Default</option>
            <option value="amount-low">Amount: Low → High</option>
            <option value="amount-high">Amount: High → Low</option>
            <option value="date-new">Date: Newest → Oldest</option>
            <option value="date-old">Date: Oldest → Newest</option>
          </select>
        </div>
        <button
          type="button"
          className="clear-filters-btn"
          onClick={handleClearAll}
        >
          Clear All
        </button>
        <button
          type="button"
          className="export-csv-btn"
          onClick={handleExportCsv}
        >
          Export CSV
        </button>
        <button
          type="button"
          className="delete-all-btn"
          onClick={onDeleteAllExpenses}
          disabled={totalExpenses.length === 0}
        >
          Delete All Expenses
        </button>
      </div>
      <ExpenseForm
        onAddExpense={onAddExpense}
        editingExpense={editingExpense}
        onCancelEdit={onCancelEdit}
      />
      {expenses.length === 0 ? (
        totalExpenses.length === 0 ? (
          <p className="empty-state">
            📋 No expenses yet. Add your first expense!
          </p>
        ) : (
          <p className="empty-state">
            🔍 No expenses found for the selected filters.
          </p>
        )
      ) : (
        <ExpenseList
          expenses={expenses}
          onDeleteExpense={onDeleteExpense}
          onEditExpense={onEditExpense}
        />
      )}
    </div>
  );
};

export default Dashboard;
