import { Truck, Banknote, RefreshCw } from "lucide-react";

const items = [
  { icon: Truck, title: "২-৫ দিনে ডেলিভারি", desc: "সারা বাংলাদেশে দ্রুত ডেলিভারি" },
  { icon: Banknote, title: "ক্যাশ অন ডেলিভারি", desc: "পণ্য হাতে পেয়ে টাকা দিন" },
  { icon: RefreshCw, title: "ইজি রিপ্লেসমেন্ট", desc: "সমস্যা হলে সহজেই বদলে নিন" },
];

const DeliveryGuarantee = () => {
  return (
    <section className="px-4 md:px-8 py-10 md:py-16 bg-secondary/30">
      <h2 className="font-serif text-2xl md:text-3xl font-bold text-center text-cream mb-6 md:mb-8">
        ডেলিভারি ও <span className="text-gold-gradient">গ্যারান্টি</span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
        {items.map((item) => (
          <div key={item.title} className="flex md:flex-col md:text-center items-center gap-4 p-4 md:p-6 rounded-xl bg-card border border-gold">
            <item.icon className="w-8 h-8 md:w-10 md:h-10 text-gold flex-shrink-0" />
            <div>
              <h3 className="text-cream font-semibold text-sm md:text-base">{item.title}</h3>
              <p className="text-muted-foreground text-xs md:text-sm">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default DeliveryGuarantee;
