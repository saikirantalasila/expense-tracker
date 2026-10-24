# Expense Tracker

A responsive React-based expense tracking application that allows users to add, edit, delete, search, filter, sort, and analyze their expenses through a simple and intuitive interface.

## Features

- Add and manage expenses
- Edit existing expenses
- Delete expenses with confirmation
- Delete all expenses with a confirmation prompt
- Disable Delete All button when no expenses are available
- Filter expenses by category, month, and year
- Search expenses by title
- Sort expenses by amount and date
- Clear all filters and search with one click
- Persist expense data using localStorage
- View total expense summary
- Expense reports with charts
- Export currently displayed expenses to CSV
- Responsive design for desktop and mobile
- Frontend login interface

## Tech Stack

- React.js
- React Router
- JavaScript (ES6+)
- CSS3
- Recharts
- Lucide React
- Vite
- Browser localStorage
- Git and GitHub

## Application Overview

The Expense Tracker is designed to provide a simple way to manage daily expenses from a single interface.

Users can add new expenses by entering the title, amount, date, and category. Existing expenses can be edited or deleted, with a confirmation step before deletion.

The dashboard provides filtering options by category, month, and year, along with search and sorting functionality for easier expense management. Users can clear all active filters and search terms with one click.

The Delete All Expenses feature allows users to delete all expenses after confirming the action. The Delete All button is disabled when no expenses are available.

The CSV export feature allows users to download currently displayed expenses as a CSV file. The exported data reflects the results after applying search, filters, and sorting, making it easier to analyze expenses in spreadsheet applications.

Expense data is persisted using browser localStorage, so data remains available after refreshing the page.

The Reports section presents expense data through visual charts for easier analysis.

## Getting Started

### Prerequisites

Make sure you have the following installed on your system:

- Node.js
- npm

### Installation

Clone the repository and install the project dependencies:

```bash
git clone https://github.com/saikirantalasila/expense-tracker.git

cd expense-tracker

npm install
```

### Running the Project

Start the development server:

```bash
npm run dev
```

The application will be available at the local development URL provided by Vite.

### Code Quality Checks

Run ESLint to check the code:

```bash
npm run lint
```

Create a production build:

```bash
npm run build
```

## Project Structure

```text
├── 📁 public
│   ├── 🖼️ favicon.svg
│   └── 🖼️ icons.svg
├── 📁 screenshots
│   ├── 🖼️ dashboard.png
│   ├── 🖼️ expense-form.png
│   ├── 🖼️ login.png
│   └── 🖼️ reports.png
├── 📁 src
│   ├── 📁 assets
│   │   └── 🖼️ vite.svg
│   ├── 📁 components
│   │   ├── 📁 ConfirmModal
│   │   │   ├── 🎨 ConfirmModal.css
│   │   │   └── 📄 ConfirmModal.jsx
│   │   ├── 📁 ExpenseFilter
│   │   │   ├── 🎨 ExpenseCategoryFilter.css
│   │   │   ├── 📄 ExpenseCategoryFilter.jsx
│   │   │   ├── 🎨 ExpenseDateFilter.css
│   │   │   └── 📄 ExpenseDateFilter.jsx
│   │   ├── 📁 ExpenseForm
│   │   │   ├── 🎨 ExpenseForm.css
│   │   │   └── 📄 ExpenseForm.jsx
│   │   ├── 📁 ExpenseItem
│   │   │   ├── 🎨 ExpenseItem.css
│   │   │   └── 📄 ExpenseItem.jsx
│   │   ├── 📁 ExpenseList
│   │   │   ├── 🎨 ExpenseList.css
│   │   │   └── 📄 ExpenseList.jsx
│   │   ├── 📁 ExpenseSummary
│   │   │   ├── 🎨 ExpenseSummary.css
│   │   │   └── 📄 ExpenseSummary.jsx
│   │   └── 📁 Navbar
│   │       ├── 🎨 Navbar.css
│   │       └── 📄 Navbar.jsx
│   ├── 📁 data
│   │   └── 📄 expenses.js
│   ├── 📁 pages
│   │   ├── 📁 AddExpense
│   │   │   └── 📄 AddExpense.jsx
│   │   ├── 📁 Dashboard
│   │   │   ├── 🎨 Dashboard.css
│   │   │   └── 📄 Dashboard.jsx
│   │   ├── 📁 Login
│   │   │   ├── 🎨 Login.css
│   │   │   └── 📄 Login.jsx
│   │   └── 📁 Reports
│   │       ├── 🎨 Reports.css
│   │       └── 📄 Reports.jsx
│   ├── 🎨 App.css
│   ├── 📄 App.jsx
│   ├── 🎨 index.css
│   └── 📄 main.jsx
├── ⚙️ .gitignore
├── 📝 README.md
├── 📄 eslint.config.js
├── 🌐 index.html
├── ⚙️ package-lock.json
├── ⚙️ package.json
└── ⚙️ vite.config.js
```

## Screenshots

### Dashboard

![Expense Tracker Dashboard](screenshots/dashboard.png)

### Add / Edit Expense

![Add and Edit Expense](screenshots/expense-form.png)

### Reports

![Expense Reports](screenshots/reports.png)

### Login

![Expense Tracker Login](screenshots/login.png)

## Current Limitations

- Authentication is currently implemented as a frontend demo interface and does not provide real user authentication.
- Expense data is stored in browser localStorage rather than a backend database.
- Data stored in localStorage is browser-specific and is not automatically synchronized across devices.

## Future Improvements

- Add backend and database integration
- Implement secure user authentication
- Add advanced expense analytics and reporting
- Improve responsive design across mobile, tablet, and desktop
- Add automated tests

## Learning Outcomes

Through this project, I practiced:

- Building reusable React components
- Managing application state and handling events
- Implementing search, filtering, and sorting
- Working with React Router
- Creating data visualizations using Recharts
- Persisting data using localStorage
- Generating and downloading CSV files using JavaScript Blob and browser APIs
- Maintaining consistent styling and validating code with ESLint

## Author

**Sai Kiran Talasila**

- GitHub: [saikirantalasila](https://github.com/saikirantalasila)
