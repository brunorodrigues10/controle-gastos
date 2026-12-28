import { useEffect, useState } from 'react'
import './App.css'
import type { Expense } from './types/expense'
import { deleteExpense, getExpenses } from './services/api';
import ExpenseForm from './components/ExpenseForm';

import styles from "./components/App.module.css"

function App() {

  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editing, setEditing] = useState<Expense | null>(null);

  useEffect(() => {
    getExpenses()
      .then(setExpenses)
      .catch(() => setError("Não foi possivel carregar os gastos."))
      .finally(() => setLoading(false));
  }, []);

  async function handleDelete(id: string) {
    if (!window.confirm("Deseja excluir este gasto?")) return;

    try {
      await deleteExpense(id);

      if (editing?.id === id) setEditing(null);

      setExpenses((current) => current.filter((expense) => expense.id !== id));
    } catch {
      window.alert("Não foi possível excluir o gasto.")
    }
  }

  function handleSaved(saved: Expense) {
    setExpenses((current) =>
      editing ? current.map((e) => (e.id === saved.id ? saved : e))
        : [...current, saved]
    );
    setEditing(null);
  }

  if (loading) return <p>Carregando...</p>;
  if (error) return <p>{error}</p>

  return <>
    <h1 className={styles.title}>Controle de Gastos</h1>

    <ul className={styles.list}>
      {expenses.map((expense) => (
        <li className={styles.list_component} key={expense.id}>
          <div className={styles.info}>
            <strong>{expense.description}</strong>
            <small className={styles.details}>
              {expense.category} • {expense.date.split("-").reverse().join("/")}
            </small>
          </div>

          <span className={styles.amount}>
            {Number(expense.amount).toLocaleString("pt-BR", {
              style: "currency",
              currency: "BRL",
            })}
          </span>
          <button className={styles.iconButton}
            onClick={() => setEditing(expense)}
            aria-label={`Editar ${expense.description}`}
            title='Editar'
          >✏️</button>

          <button
            className={styles.iconButton}
            onClick={() => handleDelete(expense.id)}
            aria-label={`Excluir ${expense.description}`}
            title='Excluir'
          >❌</button>

        </li>
      ))}
    </ul>

    <ExpenseForm
      key={editing?.id ?? "new"}
      editing={editing}
      onSaved={handleSaved}
      onCancel={() => setEditing(null)}
    />

  </>
}

export default App
