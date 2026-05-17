import React from "react";
import styles from "./ExpenseInfo.module.css";

const ExpenseInfo = (props) => {
  const { expenses } = props;
  
  const total = expenses.reduce((acc, curr) => acc + curr.amount, 0);
  const income = expenses
    .filter((expense) => expense.amount > 0)
    .reduce((acc, curr) => acc + curr.amount, 0);
  const expense = expenses
    .filter((expense) => expense.amount < 0)
    .reduce((acc, curr) => acc + curr.amount, 0);

  return (
    <div className={styles.expenseInfoContainer}>
      <div className={styles.balance}>
        <h4>YOUR BALANCE</h4>
        <h1>${total}</h1>
      </div>
      <div className={styles.incomeExpenseContainer}>
        <div>
          <h4>Income</h4>
          <p id="money-plus" className={`${styles.money} ${styles.plus}`}>
            +${income}
          </p>
        </div>
        <div>
          <h4>Expense</h4>
          <p id="money-minus" className={`${styles.money} ${styles.minus}`}>
            -${Math.abs(expense)}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ExpenseInfo;
