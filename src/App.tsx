import { useEffect, useState } from 'react'
import './App.css'
import type { Expense } from './types/expense'
import { getExpenses } from './services/api';

function App() {

  const [expenses, setExpenses] = useState<Expense[]>([]);

  useEffect(() => {
    getExpenses()
      .then(setExpenses)
      .catch((error) => console.error(error))
  }, []);

  return <>
    <h1>Controle de Gastos</h1>

    <ul>
      {expenses.map((expense) => (
        <li key={expense.id}>
          {expense.description}: R$ {Number(expense.amount).toFixed(2)}
        </li>
      ))}
    </ul>
  </>
}

export default App
