import { Card } from "./ui/card";

interface ExpenseSummaryProps {
  totalExpenses: number;
  yourShare: number;
  amountOwed: number;
  amountOwedToYou: number;
}

export function ExpenseSummary({
  totalExpenses,
  yourShare,
  amountOwed,
  amountOwedToYou,
}: ExpenseSummaryProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <SummaryCard
        title="Total Expenses"
        amount={totalExpenses}
        color="blue"
      />
      <SummaryCard
        title="Your Share"
        amount={yourShare}
        color="purple"
      />
      <SummaryCard
        title="You Owe"
        amount={amountOwed}
        color="red"
      />
      <SummaryCard
        title="Owed to You"
        amount={amountOwedToYou}
        color="green"
      />
    </div>
  );
}

interface SummaryCardProps {
  title: string;
  amount: number;
  color: "blue" | "purple" | "red" | "green";
}

function SummaryCard({ title, amount, color }: SummaryCardProps) {
  const colorClasses = {
    blue: "from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700",
    purple: "from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700",
    red: "from-red-500 to-red-600 hover:from-red-600 hover:to-red-700",
    green: "from-green-500 to-green-600 hover:from-green-600 hover:to-green-700",
  };

  return (
    <Card
      className={`
        p-6 text-white bg-gradient-to-br ${colorClasses[color]}
        transition-all duration-300 hover:shadow-xl hover:scale-105
        focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-${color}-500
      `}
      tabIndex={0}
    >
      <p className="text-sm opacity-90 mb-1">{title}</p>
      <p className="text-3xl font-bold">${amount.toFixed(2)}</p>
    </Card>
  );
}
