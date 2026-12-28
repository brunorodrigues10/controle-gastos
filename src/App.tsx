import { useEffect, useState } from 'react'
import './App.css'
import type { Expense } from './types/expense'
import { getExpenses } from './services/api';
import ExpenseForm from './components/ExpenseForm';

function App() {

  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getExpenses()
      .then(setExpenses)
      .catch(() => setError("Não foi possivel carregar os gastos."))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Carregando...</p>;
  if (error) return <p>{error}</p>

  return <>
    <h1>Controle de Gastos</h1>

    <ExpenseForm onCreated={(created) => setExpenses((current) => [...current, created])} />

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
