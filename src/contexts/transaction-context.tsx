
import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useToast } from "@/components/ui/use-toast";

export type Transaction = {
  id: string;
  amount: number;
  type: "income" | "expense";
  category: string;
  date: string;
  description: string;
};

export const transactionCategories = {
  income: ["Salary", "Freelance", "Investments", "Gifts", "Other Income"],
  expense: [
    "Housing", 
    "Food", 
    "Transport", 
    "Utilities", 
    "Entertainment", 
    "Healthcare", 
    "Shopping", 
    "Other"
  ]
};

type TransactionContextType = {
  transactions: Transaction[];
  addTransaction: (transaction: Omit<Transaction, "id">) => void;
  deleteTransaction: (id: string) => void;
  loadingTransactions: boolean;
};

const TransactionContext = createContext<TransactionContextType | undefined>(undefined);

export const useTransactions = () => {
  const context = useContext(TransactionContext);
  if (!context) {
    throw new Error("useTransactions must be used within a TransactionProvider");
  }
  return context;
};

export const TransactionProvider = ({ children }: { children: ReactNode }) => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loadingTransactions, setLoadingTransactions] = useState(true);
  const { toast } = useToast();
  
  useEffect(() => {
    // Load transactions from localStorage
    const storedTransactions = localStorage.getItem("transactions");
    
    if (storedTransactions) {
      setTransactions(JSON.parse(storedTransactions));
    } else {
      // Generate some sample data if none exists
      const sampleTransactions = generateSampleTransactions();
      setTransactions(sampleTransactions);
      localStorage.setItem("transactions", JSON.stringify(sampleTransactions));
    }
    
    setLoadingTransactions(false);
  }, []);
  
  // Save transactions to localStorage whenever they change
  useEffect(() => {
    if (!loadingTransactions) {
      localStorage.setItem("transactions", JSON.stringify(transactions));
    }
  }, [transactions, loadingTransactions]);
  
  const addTransaction = (transaction: Omit<Transaction, "id">) => {
    const newTransaction = {
      ...transaction,
      id: `t${Date.now()}`
    };
    
    setTransactions(prev => [newTransaction, ...prev]);
    
    toast({
      title: "Transaction added",
      description: `${transaction.type === "income" ? "Income" : "Expense"} of ${transaction.amount} added successfully.`
    });
  };
  
  const deleteTransaction = (id: string) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
    toast({
      title: "Transaction deleted",
      description: "Transaction has been removed successfully."
    });
  };
  
  return (
    <TransactionContext.Provider value={{ 
      transactions, 
      addTransaction, 
      deleteTransaction,
      loadingTransactions
    }}>
      {children}
    </TransactionContext.Provider>
  );
};

// Helper function to generate sample transactions
function generateSampleTransactions(): Transaction[] {
  const today = new Date();
  const oneMonthAgo = new Date();
  oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1);
  
  return [
    {
      id: "t1",
      amount: 2500,
      type: "income",
      category: "Salary",
      date: today.toISOString().split('T')[0],
      description: "Monthly salary"
    },
    {
      id: "t2",
      amount: 800,
      type: "expense",
      category: "Housing",
      date: today.toISOString().split('T')[0],
      description: "Rent payment"
    },
    {
      id: "t3",
      amount: 120,
      type: "expense",
      category: "Food",
      date: new Date(today.setDate(today.getDate() - 2)).toISOString().split('T')[0],
      description: "Grocery shopping"
    },
    {
      id: "t4",
      amount: 200,
      type: "expense",
      category: "Entertainment",
      date: new Date(today.setDate(today.getDate() - 5)).toISOString().split('T')[0],
      description: "Concert tickets"
    },
    {
      id: "t5",
      amount: 300,
      type: "income",
      category: "Freelance",
      date: new Date(today.setDate(today.getDate() - 8)).toISOString().split('T')[0],
      description: "Logo design project"
    },
    {
      id: "t6",
      amount: 50,
      type: "expense",
      category: "Transport",
      date: new Date(today.setDate(today.getDate() - 10)).toISOString().split('T')[0],
      description: "Gas"
    },
    {
      id: "t7",
      amount: 90,
      type: "expense",
      category: "Utilities",
      date: new Date(today.setDate(today.getDate() - 15)).toISOString().split('T')[0],
      description: "Electricity bill"
    },
    {
      id: "t8",
      amount: 150,
      type: "expense",
      category: "Shopping",
      date: new Date(today.setDate(today.getDate() - 20)).toISOString().split('T')[0],
      description: "New clothes"
    }
  ];
}
