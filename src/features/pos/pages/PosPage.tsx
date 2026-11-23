import { useState } from "react";
import type { PosProductItem } from "@/features/pos/constants/posData";
import { PosProductGrid } from "@/features/pos/components/PosProductGrid";
import { PosCart } from "@/features/pos/components/PosCart";
import type { CartItem } from "@/features/pos/components/PosCart";

export function PosPage() {
  const [cart, setCart] = useState<CartItem[]>([
    { id: 1, name: "Kertas HVS A4 80gr", price: 60000, qty: 1 },
    { id: 2, name: "Fotokopi A4 (Bolak-balik)", price: 300, qty: 25 },
  ]);

  const addToCart = (item: PosProductItem) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) => (i.id === item.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const updateQty = (id: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, qty: Math.max(0, i.qty + delta) } : i))
        .filter((i) => i.qty > 0),
    );
  };

  const resetCart = () => setCart([]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2">
        <PosProductGrid onAddToCart={addToCart} />
      </div>
      <div>
        <PosCart
          cart={cart}
          onUpdateQty={updateQty}
          onResetCart={resetCart}
          onCheckoutSuccess={resetCart}
        />
      </div>
    </div>
  );
}
export default PosPage;
