import useCaseOffice from "@/assets/usecase-office.jpg";
import useCaseDate from "@/assets/usecase-date.jpg";
import useCaseParty from "@/assets/usecase-party.jpg";
import useCaseMeeting from "@/assets/usecase-meeting.jpg";

const useCases = [
  {
    image: useCaseOffice,
    title: "অফিস রেডি",
    desc: "প্রফেশনাল ইম্প্রেশন তৈরি করুন",
  },
  {
    image: useCaseDate,
    title: "ডেট নাইট",
    desc: "রোমান্টিক সন্ধ্যায় আকর্ষণীয় থাকুন",
  },
  {
    image: useCaseParty,
    title: "পার্টি ভাইব",
    desc: "যেকোনো অনুষ্ঠানে সেন্টার অফ অ্যাট্রাকশন",
  },
  {
    image: useCaseMeeting,
    title: "গুরুত্বপূর্ণ মিটিং",
    desc: "আত্মবিশ্বাসী ফার্স্ট ইম্প্রেশন",
  },
];

const UseCaseGallery = () => {
  return (
    <section className="px-4 py-10 md:py-16">
      <h2 className="font-serif text-2xl md:text-3xl font-bold text-center text-cream mb-2">
        যেকোনো মুহূর্তে <span className="text-gold-gradient">পারফেক্ট</span>
      </h2>
      <p className="text-center text-muted-foreground text-sm md:text-base mb-8">
        আপনার প্রতিটি বিশেষ মুহূর্তের সঙ্গী
      </p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 max-w-4xl mx-auto">
        {useCases.map((useCase) => (
          <div
            key={useCase.title}
            className="group relative overflow-hidden rounded-xl border border-gold bg-card"
          >
            <div className="aspect-[3/4] overflow-hidden">
              <img
                src={useCase.image}
                alt={useCase.title}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                loading="lazy"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-3 md:p-4">
              <h3 className="font-semibold text-cream text-sm md:text-base">
                {useCase.title}
              </h3>
              <p className="text-muted-foreground text-xs md:text-sm">
                {useCase.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default UseCaseGallery;
