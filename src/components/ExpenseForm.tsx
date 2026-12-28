import { useState } from "react";
import type { SubmitEvent } from "react";
import { createExpense } from "../services/api";
import type { Category, Expense } from "../types/expense";

type Props = { onCreated: (expense: Expense) => void };

function ExpenseForm({ onCreated }: Props) {
    const [description, setDescription] = useState("");
    const [amount, setAmount] = useState("");
    const [category, setCategory] = useState<Category>("Alimentação");
    const [date, setDate] = useState("");
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        setSaving(true);
        setError("");

        try {
            const created = await createExpense({
                description,
                amount: Number(amount),
                category,
                date,
            });
            onCreated(created);
            setDescription("");
            setAmount("");
            setDate("");
        } catch {
            setError("Não foi possível salvor o gasto");
        } finally {
            setSaving(false);
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <input placeholder="Descrição" value={description}
                onChange={(e) => setDescription(e.target.value)} required />

            <input type="number" placeholder="Valor" min={0.01} step={0.01} value={amount}
                onChange={(e) => setAmount(e.target.value)} required />

            <select value={category}
                onChange={(e) => setCategory(e.target.value as Category)}>
                <option>Alimentação</option>
                <option>Transporte</option>
                <option>Lazer</option>
                <option>Outros</option>
            </select>

            <input type="date" value={date}
                onChange={(e) => setDate(e.target.value)} required />
            <button disabled={saving}>{saving ? "Salvando..." : "Adicionar"}</button>
            {error && <p>{error}</p>}
        </form>
    )
}

export default ExpenseForm;
