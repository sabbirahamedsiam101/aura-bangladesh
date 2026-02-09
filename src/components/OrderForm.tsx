import { useState } from "react";
import { toast } from "sonner";
import { Minus, Plus } from "lucide-react";

const UNIT_PRICE = 1490;
const ORIGINAL_PRICE = 2500;

const OrderForm = () => {
  const [form, setForm] = useState({ name: "", phone: "", address: "" });
  const [quantity, setQuantity] = useState(1);
  const [submitting, setSubmitting] = useState(false);

  const totalPrice = quantity * UNIT_PRICE;
  const totalOriginal = quantity * ORIGINAL_PRICE;
  const savings = totalOriginal - totalPrice;

  const handleQuantityChange = (delta: number) => {
    setQuantity((prev) => Math.max(1, Math.min(10, prev + delta)));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.address.trim()) {
      toast.error("সব তথ্য পূরণ করুন");
      return;
    }
    if (!/^01[3-9]\d{8}$/.test(form.phone.trim())) {
      toast.error("সঠিক মোবাইল নম্বর দিন (01XXXXXXXXX)");
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      toast.success("অর্ডার সফলভাবে সম্পন্ন হয়েছে! শীঘ্রই আপনাকে কল করা হবে।");
      setForm({ name: "", phone: "", address: "" });
      setQuantity(1);
      setSubmitting(false);
    }, 1200);
  };

  return (
    <section id="order" className="px-4 md:px-8 py-10 md:py-16 scroll-mt-4">
      <h2 className="font-serif text-2xl md:text-3xl font-bold text-center text-cream mb-2">
        এখনই <span className="text-gold-gradient">অর্ডার করুন</span>
      </h2>
      <p className="text-center text-muted-foreground text-sm md:text-base mb-6">
        ক্যাশ অন ডেলিভারি — কোনো অগ্রিম পেমেন্ট নেই
      </p>

      <form onSubmit={handleSubmit} className="max-w-lg mx-auto space-y-4">
        {/* Quantity Selector */}
        <div className="bg-card border border-gold rounded-lg p-4 md:p-6">
          <label className="block text-cream text-sm md:text-base font-medium mb-3">পরিমাণ নির্বাচন করুন</label>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 md:gap-4">
              <button
                type="button"
                onClick={() => handleQuantityChange(-1)}
                disabled={quantity <= 1}
                className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-secondary flex items-center justify-center text-cream disabled:opacity-40 active:scale-95 transition-transform"
                aria-label="Decrease quantity"
              >
                <Minus className="w-5 h-5 md:w-6 md:h-6" />
              </button>
              <span className="text-gold font-bold text-2xl md:text-3xl w-8 md:w-10 text-center">{quantity}</span>
              <button
                type="button"
                onClick={() => handleQuantityChange(1)}
                disabled={quantity >= 10}
                className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-secondary flex items-center justify-center text-cream disabled:opacity-40 active:scale-95 transition-transform"
                aria-label="Increase quantity"
              >
                <Plus className="w-5 h-5 md:w-6 md:h-6" />
              </button>
            </div>
            <div className="text-right">
              <div className="text-muted-foreground line-through text-sm md:text-base">৳{totalOriginal.toLocaleString()}</div>
              <div className="text-gold font-bold text-xl md:text-2xl">৳{totalPrice.toLocaleString()}</div>
            </div>
          </div>
          {savings > 0 && (
            <p className="text-center text-accent text-xs md:text-sm mt-2">
              আপনি সাশ্রয় করছেন ৳{savings.toLocaleString()}!
            </p>
          )}
        </div>

        <input
          type="text"
          placeholder="আপনার পুরো নাম"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          maxLength={100}
          className="w-full px-4 py-3 md:py-4 rounded-lg bg-card border border-gold text-cream placeholder:text-muted-foreground text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-gold/50"
        />
        <input
          type="tel"
          placeholder="মোবাইল নম্বর (01XXXXXXXXX)"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          maxLength={11}
          className="w-full px-4 py-3 md:py-4 rounded-lg bg-card border border-gold text-cream placeholder:text-muted-foreground text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-gold/50"
        />
        <textarea
          placeholder="ডেলিভারি ঠিকানা"
          value={form.address}
          onChange={(e) => setForm({ ...form, address: e.target.value })}
          maxLength={300}
          rows={3}
          className="w-full px-4 py-3 md:py-4 rounded-lg bg-card border border-gold text-cream placeholder:text-muted-foreground text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-gold/50 resize-none"
        />

        <button
          type="submit"
          disabled={submitting}
          className="w-full py-4 md:py-5 rounded-lg bg-primary text-primary-foreground font-semibold text-lg md:text-xl shadow-lg shadow-gold/20 active:scale-[0.98] transition-transform disabled:opacity-50"
        >
          {submitting ? "প্রক্রিয়াকরণ হচ্ছে..." : `অর্ডার কনফার্ম করুন — ৳${totalPrice.toLocaleString()}`}
        </button>

        <p className="text-center text-muted-foreground text-xs md:text-sm">
          🔒 আপনার তথ্য সম্পূর্ণ নিরাপদ
        </p>
      </form>
    </section>
  );
};

export default OrderForm;
