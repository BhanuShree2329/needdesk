import { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { CatalogueItem } from "@/data/catalogue";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useOrders } from "@/context/OrderContext";
import { toast } from "sonner";
import { X, User, Hash, Phone } from "lucide-react";

interface Props {
  item: CatalogueItem;
  onClose: () => void;
}

const OrderForm = ({ item, onClose }: Props) => {
  const [name, setName] = useState("");
  const [regNumber, setRegNumber] = useState("");
  const [phone, setPhone] = useState("");
  const { addOrder } = useOrders();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !regNumber.trim() || !phone.trim()) {
      toast.error("Please fill all fields");
      return;
    }
    if (phone.length < 10) {
      toast.error("Please enter a valid phone number");
      return;
    }

    const orderId = addOrder({
      itemId: item.id,
      itemName: item.name,
      price: item.price,
      studentName: name.trim(),
      regNumber: regNumber.trim().toUpperCase(),
      phone: phone.trim(),
      paid: false,
    });

    navigate(`/payment/${orderId}`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/30 backdrop-blur-md p-4">
      <div className="bg-card rounded-2xl border border-border w-full max-w-md p-7 relative animate-in fade-in zoom-in-95 duration-200" style={{ boxShadow: "0 24px 48px -12px hsl(230 40% 10% / 0.2)" }}>
        <button onClick={onClose} className="absolute top-4 right-4 w-8 h-8 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors">
          <X className="w-4 h-4" />
        </button>

        <div className="mb-6">
          <span className="inline-block text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-lg mb-3">New Order</span>
          <h2 className="text-xl font-bold text-foreground">{item.name}</h2>
          <p className="text-2xl font-extrabold text-primary mt-1">₹{item.price}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="name" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Full Name</Label>
            <div className="relative mt-1.5">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="John Doe" className="pl-9 h-11 rounded-xl" required />
            </div>
          </div>
          <div>
            <Label htmlFor="reg" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Registration Number</Label>
            <div className="relative mt-1.5">
              <Hash className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input id="reg" value={regNumber} onChange={(e) => setRegNumber(e.target.value)} placeholder="e.g. 22BCE1234" className="pl-9 h-11 rounded-xl" required />
            </div>
          </div>
          <div>
            <Label htmlFor="phone" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Phone Number</Label>
            <div className="relative mt-1.5">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input id="phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="9876543210" className="pl-9 h-11 rounded-xl" required />
            </div>
          </div>
          <Button type="submit" className="w-full h-12 rounded-xl text-base font-semibold mt-2" size="lg">
            Proceed to Payment
          </Button>
        </form>
      </div>
    </div>
  );
};

export default OrderForm;
