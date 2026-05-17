import React from "react";
import styles from "./ExpenseList.module.css";

import Transaction from "../Transaction/Transaction";

const ExpenseList = (props) => {
  return (
    <div className={styles.expenseListContainer}>
      <h3>Transactions</h3>
      <ul className={styles.transactionList}>
        {props.expenses.map((expense, index) => (
          <Transaction
            key={expense.id}
            index={index}
            expense={expense}
            deleteExpense={props.deleteExpense}
          />
        ))}
      </ul>
    </div>
  );
};

export default ExpenseList;
