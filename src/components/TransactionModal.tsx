
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useTransactions, transactionCategories } from "@/contexts/transaction-context";

interface TransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
  editTransaction?: {
    id: string;
    amount: number;
    type: "income" | "expense";
    category: string;
    date: string;
    description: string;
  };
}

const TransactionModal = ({
  isOpen,
  onClose,
  editTransaction,
}: TransactionModalProps) => {
  const { addTransaction } = useTransactions();
  const [type, setType] = useState<"income" | "expense">(editTransaction?.type || "expense");
  const [amount, setAmount] = useState(editTransaction?.amount?.toString() || "");
  const [category, setCategory] = useState(editTransaction?.category || "");
  const [date, setDate] = useState(editTransaction?.date || new Date().toISOString().split("T")[0]);
  const [description, setDescription] = useState(editTransaction?.description || "");
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    addTransaction({
      amount: parseFloat(amount),
      type,
      category,
      date,
      description,
    });
    
    resetForm();
    onClose();
  };
  
  const resetForm = () => {
    setType("expense");
    setAmount("");
    setCategory("");
    setDate(new Date().toISOString().split("T")[0]);
    setDescription("");
  };
  
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>
            {editTransaction ? "Edit Transaction" : "Add Transaction"}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <Button
                type="button"
                onClick={() => setType("expense")}
                variant={type === "expense" ? "default" : "outline"}
                className={type === "expense" ? "bg-expense text-white border-expense" : ""}
              >
                Expense
              </Button>
              <Button
                type="button"
                onClick={() => setType("income")}
                variant={type === "income" ? "default" : "outline"}
                className={type === "income" ? "bg-income text-white border-income" : ""}
              >
                Income
              </Button>
            </div>
            
            <div className="grid gap-2">
              <Label htmlFor="amount">Amount</Label>
              <Input
                id="amount"
                type="number"
                step="0.01"
                min="0"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
                placeholder="0.00"
                className="text-right"
              />
            </div>
            
            <div className="grid gap-2">
              <Label htmlFor="category">Category</Label>
              <Select
                value={category}
                onValueChange={setCategory}
                required
              >
                <SelectTrigger id="category">
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  {type === "income" 
                    ? transactionCategories.income.map((cat) => (
                        <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                      ))
                    : transactionCategories.expense.map((cat) => (
                        <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                      ))
                  }
                </SelectContent>
              </Select>
            </div>
            
            <div className="grid gap-2">
              <Label htmlFor="date">Date</Label>
              <Input
                id="date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </div>
            
            <div className="grid gap-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="What was this for?"
              />
            </div>
          </div>
          <DialogFooter>
            <Button 
              type="button" 
              variant="outline" 
              onClick={() => {
                resetForm();
                onClose();
              }}
            >
              Cancel
            </Button>
            <Button type="submit">
              {editTransaction ? "Update" : "Add"} Transaction
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default TransactionModal;
