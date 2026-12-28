import type { Expense, ExpenseInput } from "../types/expense";

const URL = `${import.meta.env.VITE_API_URL}/expenses`;

export async function getExpenses(): Promise<Expense[]> {
    const response = await fetch(URL);

    if (!response.ok) {
        throw new Error(`Erro ${response.status}`);
    }

    return response.json();
}

export async function createExpense(data: ExpenseInput): Promise<Expense> {

    const response = await fetch(URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),

    });

    if (!response.ok) throw new Error(`Erro ${response.status}`);

    return response.json();

}

export async function deleteExpense(id: string): Promise<void> {
    const response = await fetch(`${URL}/${id}`, { method: "DELETE" });

    if (!response.ok) throw new Error(`Erro ${response.status}`);
}

export async function updateExpense(id: string, data: ExpenseInput): Promise<Expense> {
    const response = await fetch(`${URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });

    if (!response.ok) throw new Error(`Erro ${response.status}`);

    return response.json();
}