
import { useState, useEffect } from "react";

import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Pie } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
);

function App() {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] =
    useState("Food");

  const [expenses, setExpenses] =
    useState(() => {
      const savedExpenses =
        localStorage.getItem(
          "expenses"
        );

      return savedExpenses
        ? JSON.parse(savedExpenses)
        : [];
    });

  useEffect(() => {
    localStorage.setItem(
      "expenses",
      JSON.stringify(expenses)
    );
  }, [expenses]);

  const addExpense = () => {
    if (
      title.trim() === "" ||
      amount.trim() === ""
    ) {
      alert("Please fill all fields");
      return;
    }

    const newExpense = {
      title,
      amount: Number(amount),
      category,
    };

    setExpenses([
      ...expenses,
      newExpense,
    ]);

    setTitle("");
    setAmount("");
    setCategory("Food");
  };

  const deleteExpense = (index) => {
    const updatedExpenses =
      expenses.filter(
        (_, i) => i !== index
      );

    setExpenses(updatedExpenses);
  };

  const totalExpense =
    expenses.reduce(
      (total, expense) =>
        total + expense.amount,
      0
    );

  const categoryTotals = {};

  expenses.forEach((expense) => {
    if (
      categoryTotals[
        expense.category
      ]
    ) {
      categoryTotals[
        expense.category
      ] += expense.amount;
    } else {
      categoryTotals[
        expense.category
      ] = expense.amount;
    }
  });

  const chartData = {
    labels: Object.keys(
      categoryTotals
    ),

    datasets: [
      {
        label: "Expenses",

        data: Object.values(
          categoryTotals
        ),

        backgroundColor: [
          "#36A2EB",
          "#FF6384",
          "#FFCE56",
          "#4BC0C0",
        ],

        borderWidth: 1,
      },
    ],
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "30px",
        backgroundColor: "#f5f5f5",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          color: "black",
          marginBottom: "30px",
        }}
      >
        Expense Tracker
      </h1>

      <div
        style={{
          display: "flex",
          gap: "25px",
          alignItems: "flex-start",
        }}
      >
        {/* LEFT PANEL */}

        <div
          style={{
            flex: 1,
            background: "white",
            padding: "20px",
            borderRadius: "12px",
            boxShadow:
              "0 2px 10px rgba(0,0,0,0.1)",
          }}
        >
          <h2
            style={{
              color: "black",
            }}
          >
            Add Expense
          </h2>

          <input
            type="text"
            placeholder="Expense Name"
            value={title}
            onChange={(e) =>
              setTitle(e.target.value)
            }
            style={{
              width: "90%",
              padding: "10px",
              marginBottom: "10px",
            }}
          />

          <input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) =>
              setAmount(e.target.value)
            }
            style={{
              width: "90%",
              padding: "10px",
              marginBottom: "10px",
            }}
          />

          <select
            value={category}
            onChange={(e) =>
              setCategory(
                e.target.value
              )
            }
            style={{
              width: "98%",
              padding: "10px",
              marginBottom: "10px",
            }}
          >
            <option>Food</option>
            <option>Travel</option>
            <option>Shopping</option>
            <option>Education</option>
          </select>

          <button
            onClick={addExpense}
            style={{
              width: "98%",
              padding: "10px",
              cursor: "pointer",
            }}
          >
            Add Expense
          </button>

          <hr />

          <h3
            style={{
              textAlign: "center",
            }}
          >
            Expense Distribution
          </h3>

          {expenses.length > 0 ? (
            <Pie data={chartData} />
          ) : (
            <p
              style={{
                textAlign: "center",
              }}
            >
              Add expenses to view chart
            </p>
          )}
        </div>

        {/* RIGHT PANEL */}

        <div
          style={{
            flex: 2,
            background: "white",
            padding: "20px",
            borderRadius: "12px",
            boxShadow:
              "0 2px 10px rgba(0,0,0,0.1)",
          }}
        >
          <h2
            style={{
              color: "black",
            }}
          >
            Total Spending: ₹
            {totalExpense}
          </h2>

          <hr />

          <h3>Category Summary</h3>

          {Object.entries(
            categoryTotals
          ).length === 0 ? (
            <p>
              No expenses added yet.
            </p>
          ) : (
            Object.entries(
              categoryTotals
            ).map(
              ([category, amount]) => (
                <div
                  key={category}
                  style={{
                    marginBottom: "8px",
                  }}
                >
                  <strong>
                    {category}
                  </strong>
                  : ₹{amount}
                </div>
              )
            )
          )}

          <hr />

          <h3>Expense History</h3>

          {expenses.length === 0 ? (
            <p>
              No expenses added.
            </p>
          ) : (
            expenses.map(
              (
                expense,
                index
              ) => (
                <div
                  key={index}
                  style={{
                    display: "flex",
                    justifyContent:
                      "space-between",
                    alignItems:
                      "center",
                    padding: "10px",
                    border:
                      "1px solid #ddd",
                    marginBottom:
                      "10px",
                    borderRadius:
                      "8px",
                  }}
                >
                  <div>
                    <strong>
                      {
                        expense.title
                      }
                    </strong>

                    <br />

                    ₹
                    {
                      expense.amount
                    }
                    {" • "}
                    {
                      expense.category
                    }
                  </div>

                  <button
                    onClick={() =>
                      deleteExpense(
                        index
                      )
                    }
                  >
                    Delete
                  </button>
                </div>
              )
            )
          )}
        </div>
      </div>
    </div>
  );
}

export default App;

