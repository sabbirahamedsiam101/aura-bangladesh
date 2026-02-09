import HeroSection from "@/components/HeroSection";
import EmotionalTriggers from "@/components/EmotionalTriggers";
import UseCaseGallery from "@/components/UseCaseGallery";
import SocialProof from "@/components/SocialProof";
import OfferSection from "@/components/OfferSection";
import ProductDetails from "@/components/ProductDetails";
import DeliveryGuarantee from "@/components/DeliveryGuarantee";
import OrderForm from "@/components/OrderForm";
import StickyOrderButton from "@/components/StickyOrderButton";

const Index = () => {
  return (
    <>
      <main className="min-h-screen pb-20 md:pb-0 max-w-5xl mx-auto">
        <HeroSection />
        <EmotionalTriggers />
        <UseCaseGallery />
        <SocialProof />
        <OfferSection />
        <ProductDetails />
        <DeliveryGuarantee />
        <OrderForm />

        <footer className="px-4 py-8 text-center">
          <p className="text-muted-foreground text-xs">
            © ২০২৬ — সর্বস্বত্ব সংরক্ষিত
          </p>
        </footer>
      </main>

      <StickyOrderButton />
    </>
  );
};

export default Index;
