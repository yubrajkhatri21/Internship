import { useState } from "react";
import { ExpenseCard, Expense } from "./components/ExpenseCard";
import { ExpenseSummary } from "./components/ExpenseSummary";
import { ExpenseFilter } from "./components/ExpenseFilter";
import { ExpenseDetail } from "./components/ExpenseDetail";
import { Plus } from "lucide-react";

// Mock data for demonstration
const mockExpenses: Expense[] = [
  {
    id: "1",
    description: "Team Dinner at Italian Restaurant",
    totalAmount: 240.0,
    date: "Jan 3, 2026",
    category: "Food",
    paidBy: "Sarah Chen",
    members: [
      { id: "m1", name: "Sarah Chen", amount: 60.0, paid: true },
      { id: "m2", name: "Mike Johnson", amount: 60.0, paid: true },
      { id: "m3", name: "Emma Davis", amount: 60.0, paid: false },
      { id: "m4", name: "Alex Kim", amount: 60.0, paid: true },
    ],
  },
  {
    id: "2",
    description: "Vacation House Rental - Beach Villa",
    totalAmount: 1200.0,
    date: "Dec 28, 2025",
    category: "Accommodation",
    paidBy: "Mike Johnson",
    members: [
      { id: "m1", name: "Sarah Chen", amount: 300.0, paid: true },
      { id: "m2", name: "Mike Johnson", amount: 300.0, paid: true },
      { id: "m3", name: "Emma Davis", amount: 300.0, paid: true },
      { id: "m4", name: "Alex Kim", amount: 300.0, paid: false },
    ],
  },
  {
    id: "3",
    description: "Grocery Shopping - Weekly Supplies",
    totalAmount: 156.75,
    date: "Jan 4, 2026",
    category: "Groceries",
    paidBy: "Emma Davis",
    members: [
      { id: "m1", name: "Sarah Chen", amount: 52.25, paid: false },
      { id: "m2", name: "Emma Davis", amount: 52.25, paid: true },
      { id: "m3", name: "Alex Kim", amount: 52.25, paid: true },
    ],
  },
  {
    id: "4",
    description: "Concert Tickets - Rock Festival",
    totalAmount: 320.0,
    date: "Dec 31, 2025",
    category: "Entertainment",
    paidBy: "Alex Kim",
    members: [
      { id: "m1", name: "Sarah Chen", amount: 80.0, paid: true },
      { id: "m2", name: "Mike Johnson", amount: 80.0, paid: true },
      { id: "m3", name: "Emma Davis", amount: 80.0, paid: true },
      { id: "m4", name: "Alex Kim", amount: 80.0, paid: true },
    ],
  },
  {
    id: "5",
    description: "Uber Ride to Airport",
    totalAmount: 45.0,
    date: "Jan 2, 2026",
    category: "Transportation",
    paidBy: "Sarah Chen",
    members: [
      { id: "m1", name: "Sarah Chen", amount: 22.5, paid: true },
      { id: "m2", name: "Mike Johnson", amount: 22.5, paid: false },
    ],
  },
  {
    id: "6",
    description: "Coffee Shop Meetup",
    totalAmount: 32.5,
    date: "Jan 5, 2026",
    category: "Food",
    paidBy: "Emma Davis",
    members: [
      { id: "m1", name: "Sarah Chen", amount: 8.13, paid: true },
      { id: "m2", name: "Mike Johnson", amount: 8.13, paid: false },
      { id: "m3", name: "Emma Davis", amount: 8.12, paid: true },
      { id: "m4", name: "Alex Kim", amount: 8.12, paid: true },
    ],
  },
];

export default function App() {
  const [selectedExpense, setSelectedExpense] = useState<Expense | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Extract unique categories
  const categories = Array.from(
    new Set(mockExpenses.map((exp) => exp.category))
  );

  // Filter expenses based on search and category
  const filteredExpenses = mockExpenses.filter((expense) => {
    const matchesSearch =
      expense.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      expense.paidBy.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === null || expense.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Calculate summary statistics
  const totalExpenses = mockExpenses.reduce(
    (sum, exp) => sum + exp.totalAmount,
    0
  );
  
  // Assuming "Sarah Chen" is the current user
  const yourShare = mockExpenses.reduce((sum, exp) => {
    const userMember = exp.members.find((m) => m.name === "Sarah Chen");
    return sum + (userMember?.amount || 0);
  }, 0);

  const amountOwed = mockExpenses.reduce((sum, exp) => {
    const userMember = exp.members.find((m) => m.name === "Sarah Chen");
    if (userMember && !userMember.paid && exp.paidBy !== "Sarah Chen") {
      return sum + userMember.amount;
    }
    return sum;
  }, 0);

  const amountOwedToYou = mockExpenses.reduce((sum, exp) => {
    if (exp.paidBy === "Sarah Chen") {
      const unpaidAmount = exp.members
        .filter((m) => !m.paid && m.name !== "Sarah Chen")
        .reduce((total, m) => total + m.amount, 0);
      return sum + unpaidAmount;
    }
    return sum;
  }, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Expense Sharing
              </h1>
              <p className="text-gray-600 mt-1">
                Track and manage shared expenses with your group
              </p>
            </div>
            <button
              className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-all duration-200 hover:shadow-lg hover:scale-105 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 flex items-center gap-2"
              onClick={() => alert("Add Expense feature - Demo only")}
            >
              <Plus className="size-5" />
              Add Expense
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          {/* Summary Cards */}
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Summary
            </h2>
            <ExpenseSummary
              totalExpenses={totalExpenses}
              yourShare={yourShare}
              amountOwed={amountOwed}
              amountOwedToYou={amountOwedToYou}
            />
          </section>

          {/* Filter Section */}
          <section>
            <ExpenseFilter
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              categories={categories}
            />
          </section>

          {/* Expenses List */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-900">
                Recent Expenses
              </h2>
              <p className="text-gray-600">
                {filteredExpenses.length} expense{filteredExpenses.length !== 1 ? "s" : ""}
              </p>
            </div>

            {filteredExpenses.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-lg border-2 border-dashed border-gray-300">
                <p className="text-gray-500">
                  No expenses found matching your filters.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {filteredExpenses.map((expense) => (
                  <ExpenseCard
                    key={expense.id}
                    expense={expense}
                    onCardClick={setSelectedExpense}
                  />
                ))}
              </div>
            )}
          </section>
        </div>
      </main>

      {/* Expense Detail Modal */}
      {selectedExpense && (
        <ExpenseDetail
          expense={selectedExpense}
          onClose={() => setSelectedExpense(null)}
        />
      )}
    </div>
  );
}
