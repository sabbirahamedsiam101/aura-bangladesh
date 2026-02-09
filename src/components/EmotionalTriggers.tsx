import { Clock, Award, Heart } from "lucide-react";

const triggers = [
  {
    icon: Clock,
    title: "৮-১০ ঘণ্টা স্থায়ী",
    desc: "সকাল থেকে রাত পর্যন্ত একই সুগন্ধ — রিফ্রেশ করার দরকার নেই",
  },
  {
    icon: Award,
    title: "প্রিমিয়াম ইমপোর্টেড কোয়ালিটি",
    desc: "আন্তর্জাতিক মানের উপাদান দিয়ে তৈরি — লাক্সারি ফিল গ্যারান্টি",
  },
  {
    icon: Heart,
    title: "ডেটে ও অফিসে পারফেক্ট",
    desc: "আকর্ষণীয় সুগন্ধ যা সবাই লক্ষ্য করবে — আপনাকে স্পেশাল করে তুলবে",
  },
];

const EmotionalTriggers = () => {
  return (
    <section className="px-4 md:px-8 py-10 md:py-16">
      <h2 className="font-serif text-2xl md:text-3xl font-bold text-center text-cream mb-8">
        কেন এই পারফিউম <span className="text-gold-gradient">আলাদা?</span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
        {triggers.map((t) => (
          <div
            key={t.title}
            className="flex md:flex-col md:text-center gap-4 p-4 md:p-6 rounded-xl border border-gold bg-card"
          >
            <div className="flex-shrink-0 w-10 h-10 md:w-14 md:h-14 rounded-full bg-gold-subtle flex items-center justify-center md:mx-auto">
              <t.icon className="w-5 h-5 md:w-7 md:h-7 text-gold" />
            </div>
            <div>
              <h3 className="font-semibold text-cream text-sm md:text-base mb-1">{t.title}</h3>
              <p className="text-muted-foreground text-xs md:text-sm leading-relaxed">{t.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default EmotionalTriggers;
