import { useState, useMemo } from "react";
import { catalogueItems, categories, type CatalogueItem } from "@/data/catalogue";
import CatalogueCard from "@/components/CatalogueCard";
import OrderForm from "@/components/OrderForm";
import { Input } from "@/components/ui/input";
import { Search, Package } from "lucide-react";

const CataloguePage = () => {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [orderItem, setOrderItem] = useState<CatalogueItem | null>(null);

  const filtered = useMemo(() => {
    return catalogueItems.filter((item) => {
      const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [search, selectedCategory]);

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b border-border/50 py-10 md:py-14">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-xl bg-primary/10">
              <Package className="w-5 h-5 text-primary" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">Weekly Catalogue</h1>
          </div>
          <p className="text-muted-foreground mb-8 ml-[52px]">Select items you need — top 15 most demanded get delivered to campus.</p>

          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search items..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10 h-11 rounded-xl border-border/60 focus-visible:ring-primary/30"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              {["All", ...categories].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    selectedCategory === cat
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "bg-card border border-border/60 text-muted-foreground hover:text-foreground hover:border-primary/20"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <p className="text-sm text-muted-foreground mb-5 font-medium">{filtered.length} items found</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((item) => (
            <CatalogueCard key={item.id} item={item} onOrder={setOrderItem} />
          ))}
        </div>
        {filtered.length === 0 && (
          <div className="text-center py-24">
            <Search className="w-12 h-12 mx-auto text-muted-foreground/30 mb-3" />
            <p className="text-muted-foreground font-medium">No items match your search.</p>
          </div>
        )}
      </div>

      {orderItem && <OrderForm item={orderItem} onClose={() => setOrderItem(null)} />}
    </div>
  );
};

export default CataloguePage;