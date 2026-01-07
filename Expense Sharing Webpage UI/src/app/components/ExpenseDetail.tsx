import { X, Calendar, User, DollarSign } from "lucide-react";
import { Expense } from "./ExpenseCard";
import { Badge } from "./ui/badge";

interface ExpenseDetailProps {
  expense: Expense;
  onClose: () => void;
}

export function ExpenseDetail({ expense, onClose }: ExpenseDetailProps) {
  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-in zoom-in duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-start justify-between">
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-gray-900">
              {expense.description}
            </h2>
            <Badge variant="secondary" className="mt-2">
              {expense.category}
            </Badge>
          </div>
          <button
            onClick={onClose}
            className="shrink-0 p-2 hover:bg-gray-100 rounded-full transition-colors duration-200"
            aria-label="Close"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Total Amount */}
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-lg border border-green-200">
            <p className="text-sm text-green-700 mb-1">Total Amount</p>
            <p className="text-4xl font-bold text-green-700">
              ${expense.totalAmount.toFixed(2)}
            </p>
          </div>

          {/* Info Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <InfoCard
              icon={<Calendar className="size-5 text-blue-600" />}
              label="Date"
              value={expense.date}
            />
            <InfoCard
              icon={<User className="size-5 text-purple-600" />}
              label="Paid By"
              value={expense.paidBy}
            />
            <InfoCard
              icon={<DollarSign className="size-5 text-green-600" />}
              label="Split Between"
              value={`${expense.members.length} people`}
            />
            <InfoCard
              icon={<DollarSign className="size-5 text-orange-600" />}
              label="Per Person"
              value={`$${(expense.totalAmount / expense.members.length).toFixed(2)}`}
            />
          </div>

          {/* Member Details */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-3">
              Member Contributions
            </h3>
            <div className="space-y-2">
              {expense.members.map((member) => (
                <div
                  key={member.id}
                  className={`
                    p-4 rounded-lg border transition-all duration-200
                    ${
                      member.paid
                        ? "bg-green-50 border-green-200"
                        : "bg-gray-50 border-gray-200"
                    }
                    hover:shadow-md hover:scale-[1.01]
                  `}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className={`
                          size-10 rounded-full flex items-center justify-center font-semibold
                          ${
                            member.paid
                              ? "bg-green-200 text-green-700"
                              : "bg-gray-200 text-gray-600"
                          }
                        `}
                      >
                        {member.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{member.name}</p>
                        <p className="text-sm text-gray-500">
                          {member.paid ? "Paid" : "Not paid yet"}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-lg text-gray-900">
                        ${member.amount.toFixed(2)}
                      </p>
                      {member.paid && (
                        <p className="text-sm text-green-600">✓ Settled</p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface InfoCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
}

function InfoCard({ icon, label, value }: InfoCardProps) {
  return (
    <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 hover:bg-gray-100 transition-colors duration-200">
      <div className="flex items-center gap-2 mb-1">
        {icon}
        <p className="text-sm text-gray-600">{label}</p>
      </div>
      <p className="font-semibold text-gray-900">{value}</p>
    </div>
  );
}
