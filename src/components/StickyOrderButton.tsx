const StickyOrderButton = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-3 bg-background/95 backdrop-blur-sm border-t border-gold md:hidden">
      <a
        href="#order"
        className="block w-full py-3.5 rounded-lg bg-primary text-primary-foreground font-semibold text-center text-base shadow-lg shadow-gold/20 active:scale-[0.98] transition-transform"
      >
        অর্ডার করুন — ৳১,৪৯০
      </a>
    </div>
  );
};

export default StickyOrderButton;
