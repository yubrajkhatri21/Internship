import { Users, Calendar } from "lucide-react";
import { Badge } from "./ui/badge";
import { Card } from "./ui/card";

export interface Member {
  id: string;
  name: string;
  amount: number;
  paid: boolean;
}

export interface Expense {
  id: string;
  description: string;
  totalAmount: number;
  date: string;
  category: string;
  paidBy: string;
  members: Member[];
}

interface ExpenseCardProps {
  expense: Expense;
  onCardClick?: (expense: Expense) => void;
}

export function ExpenseCard({ expense, onCardClick }: ExpenseCardProps) {
  const totalMembers = expense.members.length;
  const paidMembers = expense.members.filter((m) => m.paid).length;

  return (
    <Card
      className="p-6 cursor-pointer transition-all duration-300 hover:shadow-lg hover:scale-[1.02] focus-within:ring-2 focus-within:ring-blue-500 focus-within:ring-offset-2"
      onClick={() => onCardClick?.(expense)}
      tabIndex={0}
      role="button"
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onCardClick?.(expense);
        }
      }}
    >
      <div className="flex flex-col gap-4">
        {/* Header Section */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-gray-900 truncate">
              {expense.description}
            </h3>
            <div className="flex items-center gap-2 mt-2 text-sm text-gray-500">
              <Calendar className="size-4" />
              <span>{expense.date}</span>
            </div>
          </div>
          <Badge variant="secondary" className="shrink-0">
            {expense.category}
          </Badge>
        </div>

        {/* Amount Section */}
        <div className="flex items-end justify-between">
          <div>
            <p className="text-sm text-gray-500">Total Amount</p>
            <p className="text-3xl font-bold text-green-600">
              ${expense.totalAmount.toFixed(2)}
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-500">Paid by</p>
            <p className="font-medium text-gray-900">{expense.paidBy}</p>
          </div>
        </div>

        {/* Members Section */}
        <div className="pt-4 border-t border-gray-200">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Users className="size-4" />
              <span>
                {paidMembers} of {totalMembers} paid
              </span>
            </div>
            <div className="text-sm font-medium text-gray-900">
              ${(expense.totalAmount / totalMembers).toFixed(2)} per person
            </div>
          </div>

          {/* Member Chips */}
          <div className="flex flex-wrap gap-2">
            {expense.members.map((member) => (
              <MemberChip key={member.id} member={member} />
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
}

interface MemberChipProps {
  member: Member;
}

function MemberChip({ member }: MemberChipProps) {
  return (
    <div
      className={`
        px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200
        ${
          member.paid
            ? "bg-green-100 text-green-700 border border-green-200"
            : "bg-gray-100 text-gray-600 border border-gray-200"
        }
        hover:shadow-md hover:-translate-y-0.5
      `}
    >
      <span className="flex items-center gap-1.5">
        {member.name}
        <span className="text-xs opacity-75">${member.amount.toFixed(2)}</span>
        {member.paid && <span className="text-green-600">✓</span>}
      </span>
    </div>
  );
}
