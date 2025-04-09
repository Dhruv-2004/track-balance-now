
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import { TransactionProvider } from "@/contexts/transaction-context";

const Layout = () => {
  return (
    <TransactionProvider>
      <div className="flex min-h-screen">
        <Sidebar />
        <main className="flex-1 p-6 md:p-8 overflow-auto">
          <Outlet />
        </main>
      </div>
    </TransactionProvider>
  );
};

export default Layout;
