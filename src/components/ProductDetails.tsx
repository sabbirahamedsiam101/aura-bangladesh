const details = [
  { label: "টপ নোটস", value: "বার্গামট, ব্ল্যাককারেন্ট" },
  { label: "মিডল নোটস", value: "জেসমিন, রোজ, সিডারউড" },
  { label: "বেস নোটস", value: "ওউড, অ্যাম্বার, মাস্ক" },
  { label: "স্থায়িত্ব", value: "৮-১০ ঘণ্টা" },
  { label: "বটল সাইজ", value: "১০০ মিলি (EDP)" },
  { label: "উপযুক্ত", value: "পুরুষ ও মহিলা উভয়ের জন্য" },
];

const ProductDetails = () => {
  return (
    <section className="px-4 md:px-8 py-10 md:py-16">
      <h2 className="font-serif text-2xl md:text-3xl font-bold text-center text-cream mb-6 md:mb-8">
        প্রোডাক্ট <span className="text-gold-gradient">ডিটেইলস</span>
      </h2>

      <div className="max-w-lg mx-auto divide-y divide-border bg-card border border-gold rounded-xl p-4 md:p-6">
        {details.map((d) => (
          <div key={d.label} className="flex justify-between py-3 md:py-4">
            <span className="text-muted-foreground text-sm md:text-base">{d.label}</span>
            <span className="text-cream text-sm md:text-base font-medium">{d.value}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductDetails;
