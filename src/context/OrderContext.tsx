import React, { createContext, useContext, useState, useCallback } from "react";
import { catalogueItems, type CatalogueItem } from "@/data/catalogue";

export interface Order {
  orderId: string;
  itemId: number;
  itemName: string;
  price: number;
  studentName: string;
  regNumber: string;
  phone: string;
  paid: boolean;
  timestamp: number;
}

interface OrderContextType {
  orders: Order[];
  addOrder: (order: Omit<Order, "orderId" | "timestamp">) => string;
  getItemOrderCount: (itemId: number) => number;
  getTopItems: (count: number) => { item: CatalogueItem; orderCount: number }[];
}

const OrderContext = createContext<OrderContextType | null>(null);

let orderCounter = 1000;

export const OrderProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [orders, setOrders] = useState<Order[]>([]);

  const addOrder = useCallback((order: Omit<Order, "orderId" | "timestamp">) => {
    orderCounter++;
    const orderId = `CDS-${orderCounter}`;
    setOrders((prev) => [...prev, { ...order, orderId, timestamp: Date.now() }]);
    return orderId;
  }, []);

  const getItemOrderCount = useCallback(
    (itemId: number) => orders.filter((o) => o.itemId === itemId && o.paid).length,
    [orders]
  );

  const getTopItems = useCallback(
    (count: number) => {
      
      const counts = new Map<number, number>();
      orders
        .filter((o) => o.paid)
        .forEach((o) => counts.set(o.itemId, (counts.get(o.itemId) || 0) + 1));
      return catalogueItems
        .map((item: CatalogueItem) => ({ item, orderCount: counts.get(item.id) || 0 }))
        .filter((e: { orderCount: number }) => e.orderCount > 0)
        .sort((a: { orderCount: number }, b: { orderCount: number }) => b.orderCount - a.orderCount)
        .slice(0, count);
    },
    [orders]
  );

  return (
    <OrderContext.Provider value={{ orders, addOrder, getItemOrderCount, getTopItems }}>
      {children}
    </OrderContext.Provider>
  );
};

export const useOrders = () => {
  const ctx = useContext(OrderContext);
  if (!ctx) throw new Error("useOrders must be used within OrderProvider");
  return ctx;
};
