import { CalendarCheck, Landmark, Car, Plane, MapPin } from "lucide-react";
import { topics } from "@/lib/faqs";

const icons = { caves: Landmark, tours: MapPin, transport: Car, pickups: Plane, bookings: CalendarCheck };

export default function FAQCategories() {
  return (
    <section className="bg-[#f7f5f1] py-14">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">

        <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
          {topics.map((category) => {
            const Icon = icons[category.id];

            return (
              <a href={`#${category.id}`}
                key={category.title}
                className="group rounded-[22px] border border-[#e2ddd5] bg-white p-5 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#e7ae3c]/60 hover:shadow-lg"
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#edf4f5] text-[#14596a] transition-all duration-300 group-hover:bg-[#e7ae3c] group-hover:text-[#0e4655]">
                  <Icon size={21} />
                </div>

                <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.12em] text-[#123f55]">
                  {category.title}
                </p>
              </a>
            );
          })}
        </div>

      </div>
    </section>
  );
}