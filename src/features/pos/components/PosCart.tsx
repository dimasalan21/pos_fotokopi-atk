import { useState } from 'react';
import { Icon } from '@/components/ui/Icon';

export interface CartItem {
  id: number;
  name: string;
  price: number;
  qty: number;
}

export interface PosCartProps {
  cart: CartItem[];
  onUpdateQty: (id: number, delta: number) => void;
  onResetCart: () => void;
  onCheckoutSuccess: () => void;
}

export function PosCart({
  cart,
  onUpdateQty,
  onResetCart,
  onCheckoutSuccess,
}: PosCartProps) {
  const [paymentMethod, setPaymentMethod] = useState<'Tunai' | 'QRIS' | 'Transfer'>('Tunai');
  const [receiptSuccess, setReceiptSuccess] = useState(false);

  const subtotal = cart.reduce((acc, curr) => acc + curr.price * curr.qty, 0);
  const tax = Math.round(subtotal * 0.11);
  const total = subtotal + tax;

  const handleCheckout = () => {
    if (cart.length === 0) {
      alert('Keranjang kasir masih kosong!');
      return;
    }
    setReceiptSuccess(true);
    setTimeout(() => {
      onCheckoutSuccess();
      setReceiptSuccess(false);
    }, 2800);
  };

  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm flex flex-col justify-between h-[640px]">
      <div>
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
          <div>
            <h3 className="font-bold text-base text-slate-900">Nota Penjualan</h3>
            <p className="text-xs text-slate-400">Order #TRX-20240624-0065</p>
          </div>
          <button
            onClick={onResetCart}
            className="text-xs text-rose-600 hover:text-rose-700 font-semibold"
          >
            Reset
          </button>
        </div>

        {/* Cart items list */}
        <div className="space-y-3 overflow-y-auto max-h-[300px] pr-1">
          {cart.length === 0 ? (
            <div className="text-center py-12 text-slate-400">
              <Icon name="cart" size={40} className="mx-auto mb-2 opacity-30" />
              <p className="text-xs">Keranjang masih kosong</p>
              <p className="text-[11px] text-slate-400">Pilih barang di sebelah kiri</p>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.id}
                className="p-3 rounded-xl bg-slate-50 border border-slate-200/60 flex items-center justify-between"
              >
                <div className="flex-1 pr-2">
                  <p className="text-xs font-bold text-slate-800">{item.name}</p>
                  <p className="text-[11px] text-slate-500">
                    @ Rp {item.price.toLocaleString('id-ID')}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onUpdateQty(item.id, -1)}
                    className="w-6 h-6 rounded-md bg-white border border-slate-200 text-slate-700 flex items-center justify-center hover:bg-slate-100"
                  >
                    -
                  </button>
                  <span className="text-xs font-bold w-4 text-center">{item.qty}</span>
                  <button
                    onClick={() => onUpdateQty(item.id, 1)}
                    className="w-6 h-6 rounded-md bg-white border border-slate-200 text-slate-700 flex items-center justify-center hover:bg-slate-100"
                  >
                    +
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Payment & Totals */}
      <div className="border-t border-slate-100 pt-4 space-y-3">
        <div className="flex justify-between text-xs text-slate-500">
          <span>Subtotal</span>
          <span>Rp {subtotal.toLocaleString('id-ID')}</span>
        </div>
        <div className="flex justify-between text-xs text-slate-500">
          <span>PPN (11%)</span>
          <span>Rp {tax.toLocaleString('id-ID')}</span>
        </div>
        <div className="flex justify-between text-base font-extrabold text-slate-900 border-t border-slate-200 pt-2">
          <span>Total Pembayaran</span>
          <span className="text-blue-600">Rp {total.toLocaleString('id-ID')}</span>
        </div>

        {/* Payment Method Selector */}
        <div className="grid grid-cols-3 gap-2 pt-2">
          {(['Tunai', 'QRIS', 'Transfer'] as const).map((method) => (
            <button
              key={method}
              type="button"
              onClick={() => setPaymentMethod(method)}
              className={`py-1.5 rounded-lg text-xs font-semibold border transition ${
                paymentMethod === method
                  ? 'bg-blue-50 border-blue-600 text-blue-700'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {method}
            </button>
          ))}
        </div>

        {/* Success toast */}
        {receiptSuccess && (
          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
            <Icon name="check" size={16} className="text-emerald-600" />
            <span>Transaksi Sukses! Struk berhasil dicetak.</span>
          </div>
        )}

        <button
          onClick={handleCheckout}
          disabled={receiptSuccess}
          className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-bold text-sm shadow-md shadow-blue-500/20 transition flex items-center justify-center gap-2"
        >
          <Icon name="printer" size={18} />
          <span>Selesaikan & Cetak Struk</span>
        </button>
      </div>
    </div>
  );
}
export default PosCart;
