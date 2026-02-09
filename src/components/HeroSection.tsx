import perfumeHero from "@/assets/perfume-hero.jpg";

const HeroSection = () => {
  return (
    <section className="relative px-4 md:px-8 pt-8 md:pt-16 pb-12 md:pb-20">
      <div className="md:flex md:items-center md:gap-12 md:max-w-4xl md:mx-auto">
        {/* Hero image - on left for desktop */}
        <div className="relative mx-auto w-56 h-72 md:w-80 md:h-96 mb-6 md:mb-0 md:flex-shrink-0">
          <img
            src={perfumeHero}
            alt="Premium luxury perfume bottle"
            className="w-full h-full object-contain drop-shadow-2xl"
            loading="eager"
            width={224}
            height={288}
          />
        </div>

        {/* Text content */}
        <div className="text-center md:text-left md:flex-1">
          {/* Discount badge */}
          <div className="inline-block mb-4 px-4 py-1.5 rounded-full border border-gold bg-gold-subtle">
            <span className="text-gold text-sm font-medium tracking-wide">🔥 ৪০% ছাড় — সীমিত সময়!</span>
          </div>

          {/* Headline */}
          <h1 className="font-serif text-3xl md:text-5xl font-bold leading-tight mb-3 text-cream">
            Smell Irresistible.<br />
            <span className="text-gold-gradient">Be Unforgettable.</span>
          </h1>

          <p className="text-muted-foreground text-base md:text-lg mb-6 max-w-xs md:max-w-md mx-auto md:mx-0">
            আত্মবিশ্বাসের সুগন্ধ — ৮-১০ ঘণ্টা স্থায়ী প্রিমিয়াম পারফিউম
          </p>

          {/* CTA */}
          <a
            href="#order"
            className="inline-block w-full md:w-auto md:px-12 max-w-xs py-4 rounded-lg bg-primary text-primary-foreground font-semibold text-lg tracking-wide shadow-lg shadow-gold/20 active:scale-[0.98] transition-transform"
          >
            অর্ডার করুন — ক্যাশ অন ডেলিভারি
          </a>

          <p className="text-muted-foreground text-xs mt-3">
            ✅ সারা বাংলাদেশে ২-৫ দিনে ডেলিভারি
          </p>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
