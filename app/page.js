"use client"
import { useEffect, useState } from "react";
import TransactionModal from "./TransactionModal"
 


export default function Page() {

  const [transactions, setTransactions] = useState([])
  const [modalType, setModalType] = useState(null);

  useEffect(() => {
    async function fetchTransactions() {
      try {
        const res = await fetch("http://localhost:5000/api/transactions", {
          headers: {
            "x-api-key": process.env.NEXT_PUBLIC_API_KEY,
          },
        });

        if (!res.ok) {
          throw new Error("Failed to fetch transactions");
        }

        const data = await res.json();
        setTransactions(data.transactions);
      } catch (err) {
        console.error(err);
      }
    }

    fetchTransactions();
  }, []);

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navbar */}
      <header className="max-w-7xl mx-auto flex justify-between items-center px-8 py-6">
        <nav>
          <ul className="flex items-center gap-6">
            <li className="text-3xl font-bold mr-16">OPEI</li>
            <li>Cashback</li>
            <li>FAQs</li>
          </ul>
        </nav>

        <div className="flex items-center gap-10">
          <p>Notification</p>
          <p>AJ</p>
        </div>
      </header>

      {/* Main Dashboard */}
      <main className="w-full px-8 py-6">
        <div className="flex gap-20">

          {/* LEFT */}
          <section className="w-[420px]">

            <h1 className="text-3xl font-bold mb-8">
              My Card
            </h1>

            {/* Card */}
            <div className="w-full h-60 rounded-3xl bg-linear-to-br from-green-700 to-green-400 p-6 flex flex-col justify-between shadow-xl">

              <div className="flex justify-between">
                <p className="text-2xl">•</p>
                <p>USD</p>
              </div>

              <div>
                <p className="text-2xl tracking-widest">
                  **** **** 0000 0000
                </p>

                <p className="mt-3 text-sm">
                  06/26
                </p>
              </div>

              <div className="flex justify-between items-end">
                <p className="text-3xl font-semibold">
                  $0.00
                </p>

                <p className="text-4xl font-bold italic">
                  VISA
                </p>
              </div>
            </div>

            {/* add expense/income button */}
            <div className="flex justify-center items-center gap-3">
              <div className="flex flex-col items-center bg-linear-to-r from-red-600 to-white mt-5 p-10 rounded-2xl">
                <p>Total Expense</p>
                <p>$0</p>
              </div>
              <div className="flex flex-col items-center bg-linear-to-r from-white to-green-500 mt-5 p-10 rounded-2xl">
                <p>Total Income</p>
                <p className="">$0</p>
              </div>
            </div>

            {/* Buttons */}
            <div className="grid grid-cols-2 gap-5 mt-5">

              <div  onClick={() => setModalType("expense")} className="rounded-2xl p-8 bg-linear-to-r from-blue-600 to-indigo-500 cursor-pointer">
                <p>Add Expense</p>
              </div>

              <div  onClick={() => setModalType("income")} className="rounded-2xl p-8 bg-linear-to-r from-purple-600 to-violet-500 cursor-pointer">
                <p>Add Income</p>
              </div>

              <div className="rounded-2xl p-8 bg-linear-to-r from-indigo-600 to-purple-500 cursor-pointer">
                <p>Receive Money</p>
              </div>

              <div className="rounded-2xl p-8 bg-linear-to-r from-fuchsia-600 to-violet-500 cursor-pointer">
                <p>Withdraw Money</p>
              </div>

            </div>

          </section>

          {/* RIGHT */}
          <section className="flex-1">

            <h1 className="text-3xl font-bold mb-8">
              Transactions
            </h1>

            {/* Transaction */}
            <div>
              {transactions.map((transaction) => (
                <div className="flex flex-row justify-between items-center py-5 border-b border-gray-700" key={transaction._id}>
                  <div>
                    <p className="font-semibold text-lg">{transaction.name}</p>
                    <p className="text-gray-400 text-sm">{transaction.description}</p>
                  </div>
                  <p className="">${transaction.amount}</p>
                </div>
              ))}
            </div>

            <div className="flex justify-between items-center py-5 border-b border-gray-700">
              <div>
                <p className="font-semibold text-lg">Amazon</p>
                <p className="text-gray-400 text-sm">Products</p>
              </div>

              <p className="text-lg">-$1400</p>
            </div>
    
            <div className="flex justify-between items-center py-5 border-b border-gray-700">
              <div>
                <p className="font-semibold text-lg">Netflix</p>
                <p className="text-gray-400 text-sm">Entertainment</p>
              </div>

              <p className="text-lg">-$20</p>
            </div>

            <div className="flex justify-between items-center py-5 border-b border-gray-700">
              <div>
                <p className="font-semibold text-lg">Balance Top Up</p>
                <p className="text-gray-400 text-sm">Wallet</p>
              </div>

              <p className="text-green-500 text-lg">$1000</p>
            </div>

            <div className="flex justify-between items-center py-5 border-b border-gray-700">
              <div>
                <p className="font-semibold text-lg">Airbnb</p>
                <p className="text-gray-400 text-sm">Hospitality</p>
              </div>

              <p className="text-lg">-$956</p>
            </div>

            <div className="flex justify-between items-center py-5 border-b border-gray-700">
              <div>
                <p className="font-semibold text-lg">Money Transfer</p>
                <p className="text-gray-400 text-sm">From Ann Gray</p>
              </div>

              <p className="text-green-500 text-lg">$500</p>
            </div>

          </section>

        </div>
      </main>

    {modalType && (
  <TransactionModal
    title={modalType === "expense" ? "Add Expense" : "Add Income"}
    onClose={() => setModalType(null)}
    onSubmit={(data) => {
      console.log({
        ...data,
        type: modalType,
      });
    }}
  />
)}

    </div>
  );
  
}