export type Category = "Alimentação" | "Transporte" | "Lazer" | "Outros";

export type Expense = {
    id: string,
    description: string,
    amount: number,
    category: Category;
    date: string;
};

export type ExpenseInput = Omit<Expense, "id">;