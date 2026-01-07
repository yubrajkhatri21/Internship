import { Search, Filter } from "lucide-react";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";

interface ExpenseFilterProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedCategory: string | null;
  onCategoryChange: (category: string | null) => void;
  categories: string[];
}

export function ExpenseFilter({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  categories,
}: ExpenseFilterProps) {
  return (
    <Card className="p-4 transition-all duration-300 hover:shadow-md">
      <div className="flex flex-col gap-4">
        {/* Search Input */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
          <Input
            type="text"
            placeholder="Search expenses..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-10 transition-all duration-200 focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Category Filter */}
        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Filter className="size-4" />
            <span>Filter:</span>
          </div>
          
          <CategoryBadge
            label="All"
            isSelected={selectedCategory === null}
            onClick={() => onCategoryChange(null)}
          />
          
          {categories.map((category) => (
            <CategoryBadge
              key={category}
              label={category}
              isSelected={selectedCategory === category}
              onClick={() => onCategoryChange(category)}
            />
          ))}
        </div>
      </div>
    </Card>
  );
}

interface CategoryBadgeProps {
  label: string;
  isSelected: boolean;
  onClick: () => void;
}

function CategoryBadge({ label, isSelected, onClick }: CategoryBadgeProps) {
  return (
    <Badge
      variant={isSelected ? "default" : "outline"}
      className={`
        cursor-pointer transition-all duration-200
        hover:scale-105 hover:shadow-md
        ${isSelected ? "ring-2 ring-blue-300" : ""}
      `}
      onClick={onClick}
    >
      {label}
    </Badge>
  );
}
