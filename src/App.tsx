import { useEffect, useState } from 'react'
import './App.css'
import type { Expense } from './types/expense'
import { deleteExpense, getExpenses } from './services/api';
import ExpenseForm from './components/ExpenseForm';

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
    <h1>Controle de Gastos</h1>

    <ExpenseForm
      key={editing?.id ?? "new"}
      editing={editing}
      onSaved={handleSaved}
      onCancel={() => setEditing(null)}
    />

    <ul>
      {expenses.map((expense) => (
        <li key={expense.id}>
          {expense.description}: R$ {Number(expense.amount).toFixed(2)}
          <button onClick={() => setEditing(expense)}>Editar</button>
          <button onClick={() => handleDelete(expense.id)}>Excluir</button>
        </li>
      ))}
    </ul>


  </>
}

export default App
