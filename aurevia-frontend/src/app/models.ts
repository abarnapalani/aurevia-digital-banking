export interface Customer { _id?: string; name: string; email: string; phone?: string; status?: string; }
export interface Account { _id?: string; accountNumber: string; customerName: string; type: string; balance: number; status?: string; }
export interface Transaction { _id?: string; reference: string; type: string; amount: number; status: string; createdAt?: string; description?: string; }
export interface Loan { _id?: string; customerName: string; amount: number; purpose: string; status: string; }
