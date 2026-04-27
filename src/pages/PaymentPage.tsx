import { useParams, useNavigate } from "react-router-dom";
import { useOrders } from "@/context/OrderContext";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Copy } from "lucide-react";
import { toast } from "sonner";
import { useState } from "react";

const PaymentPage = () => {
  const { orderId } = useParams<{ orderId: string }>();
  const { orders, addOrder } = useOrders();
  const navigate = useNavigate();
  const [paid, setPaid] = useState(false);

  const order = orders.find((o) => o.orderId === orderId);

  if (!order) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground mb-2">Order not found</h2>
          <p className="text-muted-foreground mb-4">This order doesn't exist or has expired.</p>
          <Button onClick={() => navigate("/catalogue")}>Back to Catalogue</Button>
        </div>
      </div>
    );
  }

  const handlePayment = () => {
    // Simulate payment — in production this would redirect to a real payment gateway
    const idx = orders.findIndex((o) => o.orderId === orderId);
    if (idx !== -1) {
      orders[idx].paid = true;
    }
    setPaid(true);
    toast.success("Payment successful!");
  };

  const copyOrderId = () => {
    navigator.clipboard.writeText(order.orderId);
    toast.success("Order ID copied!");
  };

  if (paid) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 bg-background">
        <div className="bg-card border border-border/60 rounded-2xl p-8 max-w-md w-full shadow-lg">
          <div className="mx-auto w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-5">
            <CheckCircle2 className="w-8 h-8 text-primary" />
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-2 text-center">Payment Successful!</h2>
          <p className="text-muted-foreground mb-6 text-center">Your order has been confirmed.</p>

          <div className="bg-muted/60 rounded-xl p-4 mb-6">
            <p className="text-sm text-muted-foreground mb-1">Order ID</p>
            <div className="flex items-center justify-center gap-2">
              <span className="text-xl font-bold text-primary font-mono">{order.orderId}</span>
              <button onClick={copyOrderId} className="text-muted-foreground hover:text-foreground transition-colors">
                <Copy className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="text-left space-y-2 bg-muted/40 rounded-xl p-4 mb-6 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Item</span>
              <span className="font-medium text-foreground">{order.itemName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Amount</span>
              <span className="font-medium text-foreground">₹{order.price}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Name</span>
              <span className="font-medium text-foreground">{order.studentName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Reg No.</span>
              <span className="font-medium text-foreground">{order.regNumber}</span>
            </div>
          </div>

          <p className="text-xs text-muted-foreground mb-4 text-center">
            No refunds. Items can be inspected at delivery with immediate replacement if defective.
          </p>

          <Button onClick={() => navigate("/catalogue")} className="w-full rounded-full">
            Continue Shopping
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-background">
      <div className="bg-card border border-border/60 rounded-2xl p-8 max-w-md w-full shadow-lg">
        <h2 className="text-2xl font-bold text-foreground mb-1">Complete Payment</h2>
        <p className="text-muted-foreground mb-6">Review your order and pay to confirm.</p>

        <div className="space-y-3 bg-muted/40 rounded-xl p-4 mb-6 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Item</span>
            <span className="font-medium text-foreground">{order.itemName}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Price</span>
            <span className="font-medium text-foreground">₹{order.price}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Student</span>
            <span className="font-medium text-foreground">{order.studentName}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Reg No.</span>
            <span className="font-medium text-foreground">{order.regNumber}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Phone</span>
            <span className="font-medium text-foreground">{order.phone}</span>
          </div>
        </div>

        <div className="bg-primary/10 border border-primary/20 rounded-xl p-4 mb-6">
          <p className="text-sm font-medium text-foreground mb-1">Total Amount</p>
          <p className="text-3xl font-bold text-primary">₹{order.price}</p>
        </div>

        <p className="text-xs text-muted-foreground mb-4">
          By paying, you agree to our no-refund policy. Defective items can be replaced at delivery upon inspection.
        </p>

        <Button onClick={handlePayment} size="lg" className="w-full text-base font-semibold rounded-full">
          Pay ₹{order.price}
        </Button>
      </div>
    </div>
  );
};

export default PaymentPage;