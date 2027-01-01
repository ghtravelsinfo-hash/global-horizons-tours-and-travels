import { Car, ShieldCheck, MapPinned, BadgeCheck, Compass } from "lucide-react";

const features = [
  { title: "Comfortable Vehicles", description: "Clean, well-maintained vehicles for relaxed journeys.", icon: Car },
  { title: "Professional Drivers", description: "Experienced drivers for comfortable, reliable travel.", icon: ShieldCheck },
  { title: "Customised Travel", description: "Tours planned around your dates and preferences.", icon: MapPinned },
  { title: "Transparent Service", description: "Clear pricing and honest communication.", icon: BadgeCheck },
  { title: "Local Expertise", description: "Discover Aurangabad and Maharashtra with local knowledge.", icon: Compass },
];

export default function HomeWhyChooseUs() {
  return (
    <section id="why-choose-us" aria-labelledby="why-choose-title" className="bg-[#faf9f5] py-12 sm:py-16">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <h2 id="why-choose-title" className="text-center font-serif text-3xl font-bold text-[#123f55] sm:text-4xl">
          Why <span className="italic text-[#b9471e]">Choose Us?</span>
        </h2>
        <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {features.map(({ title, description, icon: Icon }) => (
            <li key={title} className="flex flex-col items-center rounded-xl border border-[#125467]/10 bg-white px-4 py-6 text-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#eef4f3] text-[#125467]">
                <Icon size={23} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-serif text-lg font-bold leading-tight text-[#123f55]">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-[#52656d]">{description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
