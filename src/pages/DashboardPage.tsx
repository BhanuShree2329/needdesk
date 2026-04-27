import { useOrders } from "@/context/OrderContext";
import { catalogueItems } from "@/data/catalogue";
import { Trophy, Package, ShoppingCart, TrendingUp } from "lucide-react";

const DashboardPage = () => {
  const { orders } = useOrders();
  const paidOrders = orders.filter((o) => o.paid);

  // Count orders per item
  const countMap = new Map<number, number>();
  paidOrders.forEach((o) => countMap.set(o.itemId, (countMap.get(o.itemId) || 0) + 1));

  const ranked = catalogueItems
    .map((item) => ({ item, count: countMap.get(item.id) || 0 }))
    .filter((e) => e.count > 0)
    .sort((a, b) => b.count - a.count);

  const top15 = ranked.slice(0, 15);
  const totalRevenue = paidOrders.reduce((sum, o) => sum + o.price, 0);
  const uniqueItems = countMap.size;

  return (
    <div className="min-h-screen">
      <div className="bg-primary/5 border-b border-border/50 py-10">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Order Dashboard</h1>
          <p className="text-muted-foreground">Live view of this week's demand. Top 15 items will be shortlisted for delivery.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { icon: ShoppingCart, label: "Total Orders", value: paidOrders.length, color: "text-primary" },
            { icon: Package, label: "Unique Items", value: uniqueItems, color: "text-teal-600" },
            { icon: TrendingUp, label: "Total Revenue", value: `₹${totalRevenue}`, color: "text-emerald-600" },
            { icon: Trophy, label: "Shortlisted", value: `${Math.min(top15.length, 15)} / 15`, color: "text-amber-600" },
          ].map(({ icon: Icon, label, value, color }) => (
            <div key={label} className="bg-card border border-border/60 rounded-2xl p-5 hover:shadow-sm transition-all">
              <div className="flex items-center gap-3 mb-2">
                <Icon className={`w-5 h-5 ${color}`} />
                <span className="text-sm text-muted-foreground">{label}</span>
              </div>
              <p className="text-2xl font-bold text-foreground">{value}</p>
            </div>
          ))}
        </div>

        {/* Top 15 */}
        <div className="bg-card border border-border/60 rounded-2xl overflow-hidden">
          <div className="px-6 py-4 border-b border-border/50 bg-primary/5">
            <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
              <Trophy className="w-5 h-5 text-amber-500" />
              Top 15 Shortlisted Items
            </h2>
            <p className="text-sm text-muted-foreground">Items with the highest order count will be procured this week.</p>
          </div>

          {top15.length === 0 ? (
            <div className="py-16 text-center text-muted-foreground">
              <Package className="w-12 h-12 mx-auto mb-3 opacity-40" />
              <p className="font-medium">No orders yet</p>
              <p className="text-sm">Orders will appear here as students place them.</p>
            </div>
          ) : (
            <div className="divide-y divide-border/50">
              {top15.map(({ item, count }, i) => (
                <div key={item.id} className="flex items-center px-6 py-4 hover:bg-muted/30 transition-colors">
                  <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold mr-4 ${
                    i < 3 ? "bg-amber-100 text-amber-700" : "bg-muted text-muted-foreground"
                  }`}>
                    {i + 1}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-foreground truncate">{item.name}</p>
                    <p className="text-xs text-muted-foreground">{item.category} · ₹{item.price}</p>
                  </div>
                  <div className="text-right ml-4">
                    <p className="text-lg font-bold text-primary">{count}</p>
                    <p className="text-xs text-muted-foreground">orders</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* All items with orders */}
        {ranked.length > 15 && (
          <div className="mt-8 bg-card border border-border/60 rounded-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-border/50">
              <h2 className="text-lg font-bold text-foreground">Other Demanded Items</h2>
              <p className="text-sm text-muted-foreground">Items that didn't make the top 15 cut this week.</p>
            </div>
            <div className="divide-y divide-border/50">
              {ranked.slice(15).map(({ item, count }, i) => (
                <div key={item.id} className="flex items-center px-6 py-3 hover:bg-muted/30 transition-colors">
                  <span className="w-8 text-sm text-muted-foreground font-medium mr-4">{i + 16}</span>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-foreground truncate">{item.name}</p>
                    <p className="text-xs text-muted-foreground">{item.category}</p>
                  </div>
                  <p className="text-sm font-semibold text-muted-foreground">{count} orders</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardPage;