import type { CatalogueItem } from "@/data/catalogue";
import { Button } from "@/components/ui/button";
import { ShoppingCart } from "lucide-react";
import { useOrders } from "@/context/OrderContext";

interface Props {
  item: CatalogueItem;
  onOrder: (item: CatalogueItem) => void;
}

// Soft, calming colors for each category
const categoryColors: Record<string, string> = {
  Electronics: "bg-teal-50/80 text-teal-700 border-teal-200/60",
  Stationery: "bg-amber-50/80 text-amber-700 border-amber-200/60",
  Hardware: "bg-stone-100/80 text-stone-600 border-stone-200/60",
  "Art & Craft": "bg-rose-50/80 text-rose-600 border-rose-200/60",
  "Lab Supplies": "bg-sky-50/80 text-sky-700 border-sky-200/60",
  Tools: "bg-orange-50/80 text-orange-700 border-orange-200/60",
};

const CatalogueCard = ({ item, onOrder }: Props) => {
  const { getItemOrderCount } = useOrders();
  const count = getItemOrderCount(item.id);

  return (
    <div 
      className="group bg-card rounded-2xl border border-border p-5 flex flex-col justify-between transition-all duration-300 hover:scale-[1.02] hover:border-primary/15"
      style={{ boxShadow: "var(--shadow-card)" }} 
      onMouseEnter={(e) => e.currentTarget.style.boxShadow = "var(--shadow-card-hover)"} 
      onMouseLeave={(e) => e.currentTarget.style.boxShadow = "var(--shadow-card)"}
    >
      <div>
        <div className="flex items-center justify-between mb-3">
          <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border ${categoryColors[item.category] || "bg-muted text-muted-foreground"}`}>
            {item.category}
          </span>
          {count > 0 && (
            <span className="text-[11px] font-bold text-primary bg-primary/8 px-2 py-0.5 rounded-full">
              {count} ordered
            </span>
          )}
        </div>
        <h3 className="font-semibold text-foreground mb-1 leading-snug text-[15px]">{item.name}</h3>
      </div>
      <div className="flex items-center justify-between mt-4 pt-4 border-t border-border/60">
        <span className="text-xl font-bold text-primary">₹{item.price}</span>
        <Button size="sm" onClick={() => onOrder(item)} className="gap-1.5 rounded-full text-xs h-9 px-4 bg-primary hover:bg-primary/90 transition-colors">
          <ShoppingCart className="w-3.5 h-3.5" />
          Order
        </Button>
      </div>
    </div>
  );
};

export default CatalogueCard;
