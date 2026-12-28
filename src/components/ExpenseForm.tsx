import { useState } from "react";
import type { SubmitEvent } from "react";
import { createExpense, updateExpense } from "../services/api";
import type { Category, Expense } from "../types/expense";

import styles from "./ExpenseForm.module.css"

type Props = {
    editing: Expense | null;
    onSaved: (expense: Expense) => void;
    onCancel: () => void;
};

function ExpenseForm({ editing, onSaved, onCancel }: Props) {
    const [description, setDescription] = useState(editing?.description ?? "");
    const [amount, setAmount] = useState(editing ? String(editing.amount) : "");
    const [category, setCategory] = useState<Category>(editing?.category ?? "Alimentação");
    const [date, setDate] = useState(editing?.date ?? "");
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        setSaving(true);
        setError("");

        try {
            const data = { description, amount: Number(amount), category, date };
            const saved = editing
                ? await updateExpense(editing.id, data)
                : await createExpense(data);
            onSaved(saved);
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
        <form className={styles.form} onSubmit={handleSubmit}>
            <input className={styles.description} placeholder="Descrição" value={description}
                onChange={(e) => setDescription(e.target.value)} required />

            <input type="number" placeholder="Valor" min={0.01} step={0.01} value={amount}
                onChange={(e) => setAmount(e.target.value)} required />

            <select value={category}
                onChange={(e) => setCategory(e.target.value as Category)}>
                <option>Alimentação</option>
                <option>Transporte</option>
                <option>Lazer</option>
                <option>Contas</option>
                <option>Outros</option>
            </select>

            <input type="date" value={date}
                onChange={(e) => setDate(e.target.value)} required />
            <button className={styles.addButton} disabled={saving}>
                {saving ? "Salvando..." : editing ? "Salvar" : "Adicionar"}</button>
            {editing && <button type="button" onClick={onCancel}>Cancelar</button>}
        </form>
    )
}

export default ExpenseForm;
