import { useState, useEffect } from "react";

const OfferSection = () => {
  const [time, setTime] = useState({ h: 2, m: 47, s: 33 });

  useEffect(() => {
    const interval = setInterval(() => {
      setTime((prev) => {
        let { h, m, s } = prev;
        s--;
        if (s < 0) { s = 59; m--; }
        if (m < 0) { m = 59; h--; }
        if (h < 0) { h = 0; m = 0; s = 0; clearInterval(interval); }
        return { h, m, s };
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <section className="px-4 md:px-8 py-10 md:py-16 text-center">
      <div className="max-w-2xl mx-auto">
        <h2 className="font-serif text-2xl md:text-3xl font-bold text-cream mb-2">
          সীমিত সময়ের <span className="text-gold-gradient">স্পেশাল অফার</span>
        </h2>

        <p className="text-destructive text-sm md:text-base font-medium mb-4">⚡ মাত্র ৩৭টি স্টকে আছে!</p>

        {/* Price */}
        <div className="flex items-center justify-center gap-3 mb-6">
          <span className="text-muted-foreground line-through text-lg md:text-xl">৳২,৫০০</span>
          <span className="text-gold font-serif text-4xl md:text-5xl font-bold">৳১,৪৯০</span>
        </div>

        {/* Countdown */}
        <p className="text-muted-foreground text-xs md:text-sm mb-2">অফার শেষ হচ্ছে:</p>
        <div className="flex justify-center gap-2 md:gap-4 mb-6">
          {[
            { val: pad(time.h), label: "ঘণ্টা" },
            { val: pad(time.m), label: "মিনিট" },
            { val: pad(time.s), label: "সেকেন্ড" },
          ].map((u) => (
            <div key={u.label} className="bg-card border border-gold rounded-lg px-4 md:px-6 py-2 md:py-3 min-w-[4rem] md:min-w-[5rem]">
              <div className="text-gold font-mono text-2xl md:text-3xl font-bold">{u.val}</div>
              <div className="text-muted-foreground text-[10px] md:text-xs">{u.label}</div>
            </div>
          ))}
        </div>

        <a
          href="#order"
          className="inline-block w-full md:w-auto md:px-16 max-w-xs py-4 rounded-lg bg-primary text-primary-foreground font-semibold text-lg shadow-lg shadow-gold/20 active:scale-[0.98] transition-transform"
        >
          এখনই অর্ডার করুন
        </a>
      </div>
    </section>
  );
};

export default OfferSection;
