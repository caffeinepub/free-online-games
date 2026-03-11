import { CATEGORIES } from "@/lib/games";

interface CategoryFilterProps {
  selected: string;
  onChange: (cat: string) => void;
}

export function CategoryFilter({ selected, onChange }: CategoryFilterProps) {
  return (
    <div
      className="flex flex-wrap gap-2"
      role="tablist"
      aria-label="Game categories"
    >
      {CATEGORIES.map((cat) => {
        const isSelected = selected === cat;
        const activeStyle = (() => {
          if (!isSelected)
            return "border-border text-muted-foreground hover:text-foreground hover:border-muted-foreground";
          switch (cat) {
            case "Puzzle":
              return "border-[#6366f1] text-[#6366f1] bg-[#6366f1]/10";
            case "Arcade":
              return "border-[#22c55e] text-[#22c55e] bg-[#22c55e]/10";
            case "Strategy":
              return "border-[#f59e0b] text-[#f59e0b] bg-[#f59e0b]/10";
            case "Reflex":
              return "border-[#14b8a6] text-[#14b8a6] bg-[#14b8a6]/10";
            default:
              return "border-primary text-primary bg-primary/10";
          }
        })();
        return (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={isSelected}
            data-ocid="nav.category.tab"
            onClick={() => onChange(cat)}
            className={`px-4 py-1.5 rounded-full border text-sm font-medium font-display transition-all duration-200 ${activeStyle}`}
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
}
