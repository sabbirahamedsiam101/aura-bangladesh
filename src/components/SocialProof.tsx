import { Star, ShieldCheck, Truck, BadgeCheck } from "lucide-react";

const testimonials = [
  { name: "রাফিদ হাসান", location: "ঢাকা", text: "অসাধারণ পারফিউম! সকাল ৮টায় দিয়ে রাত ১০টাতেও সুগন্ধ ছিল। অফিসে সবাই জিজ্ঞেস করেছে।" },
  { name: "তাসনিম আক্তার", location: "চট্টগ্রাম", text: "আমার হাজবেন্ডের জন্য কিনেছিলাম, এখন আমিও ব্যবহার করি! প্রিমিয়াম কোয়ালিটি।" },
  { name: "সাকিব আহমেদ", location: "সিলেট", text: "ডেটে যাওয়ার আগে এটা দিলে কমপ্লিমেন্ট পাওয়া গ্যারান্টি। দাম অনুযায়ী সেরা।" },
  { name: "ফারিয়া ইসলাম", location: "রাজশাহী", text: "ক্যাশ অন ডেলিভারিতে ৩ দিনেই পেয়ে গেছি। প্যাকেজিংও অনেক সুন্দর।" },
];

const SocialProof = () => {
  return (
    <section className="px-4 md:px-8 py-10 md:py-16 bg-secondary/30">
      <h2 className="font-serif text-2xl md:text-3xl font-bold text-center text-cream mb-2">
        কাস্টমাররা কী বলছেন
      </h2>
      <div className="flex justify-center gap-0.5 mb-6 md:mb-8">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="w-4 h-4 md:w-5 md:h-5 fill-gold text-gold" />
        ))}
        <span className="text-muted-foreground text-xs md:text-sm ml-2">৪.৯/৫ (৫২০+ রিভিউ)</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 max-w-3xl mx-auto mb-8">
        {testimonials.map((t) => (
          <div key={t.name} className="p-4 md:p-5 rounded-xl bg-card border border-gold">
            <div className="flex gap-0.5 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3 h-3 fill-gold text-gold" />
              ))}
            </div>
            <p className="text-cream text-sm md:text-base mb-2 leading-relaxed">"{t.text}"</p>
            <p className="text-muted-foreground text-xs md:text-sm">— {t.name}, {t.location}</p>
          </div>
        ))}
      </div>

      {/* Trust badges */}
      <div className="flex justify-center gap-6 md:gap-12 text-center">
        {[
          { icon: ShieldCheck, label: "১০০% অথেনটিক" },
          { icon: Truck, label: "ফাস্ট ডেলিভারি" },
          { icon: BadgeCheck, label: "ক্যাশ অন ডেলিভারি" },
        ].map((b) => (
          <div key={b.label} className="flex flex-col items-center gap-1">
            <b.icon className="w-6 h-6 md:w-8 md:h-8 text-gold" />
            <span className="text-xs md:text-sm text-muted-foreground">{b.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SocialProof;
