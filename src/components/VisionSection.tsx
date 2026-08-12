import SectionHeading from "./SectionHeading";
import FadeIn from "./FadeIn";
import CTAButton from "./CTAButton";

const VISION_ITEMS = [
  {
    number: "01",
    title: "Global Recognition",
    description:
      "We strive to be globally recognized as the premier provider of holiday homes, known for our commitment to exceptional quality, personalized service, and prime locations that showcase the beauty of diverse destinations.",
  },
  {
    number: "02",
    title: "Diverse Offerings",
    description:
      "Our vision includes a portfolio of diverse holiday homes that cater to a range of preferences and lifestyles. Whether it's a secluded mountain retreat, a beachfront paradise, or an urban oasis, Elixir holiday homes aims to offer the perfect accommodation for every traveler.",
  },
];

export default function VisionSection() {
  return (
    <section className="bg-ivory px-6 py-24 sm:px-10 sm:py-32">
      <div className="mx-auto max-w-[1500px]">
        <SectionHeading label="Looking Ahead" title="Our Vision" className="mb-16" />

        <div className="grid grid-cols-1 gap-12 border-t border-obsidian/10 pt-14 sm:grid-cols-2 sm:gap-16">
          {VISION_ITEMS.map((item, i) => (
            <FadeIn key={item.number} delay={i * 0.1}>
              <span className="font-display text-3xl text-champagne">{item.number}</span>
              <h3 className="font-display mt-4 text-2xl text-obsidian sm:text-[1.8rem]">{item.title}</h3>
              <p className="mt-4 text-[15px] leading-relaxed text-stone">{item.description}</p>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.25} className="mt-16 flex justify-start">
          <CTAButton href="/contact" variant="primary">
            Experience Elixir
          </CTAButton>
        </FadeIn>
      </div>
    </section>
  );
}
