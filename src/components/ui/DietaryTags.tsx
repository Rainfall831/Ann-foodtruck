import type { DietaryLabel } from "@/types";
import { Badge } from "@/components/ui/Badge";

const LABELS: Record<DietaryLabel, string> = {
  vegetarian: "Vegetarian",
  vegan: "Vegan",
  "gluten-free": "GF",
  spicy: "Spicy",
  "dairy-free": "Dairy-free",
  "nut-free": "Nut-free",
};

export function DietaryTags({ labels }: { labels: DietaryLabel[] }) {
  if (!labels.length) return null;
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Dietary labels">
      {labels.map((label) => (
        <li key={label}>
          <Badge tone="muted">{LABELS[label]}</Badge>
        </li>
      ))}
    </ul>
  );
}
