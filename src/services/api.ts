import type { Expense } from "../types/expense";

const URL = `${import.meta.env.VITE_API_URL}/expenses`;

export async function getExpenses(): Promise<Expense[]> {
    const response = await fetch(URL);

    if (!response.ok) {
        throw new Error(`Erro ${response.status}`);
    }

    return response.json();
}