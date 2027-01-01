import Link from "next/link";
import { topics } from "@/lib/faqs";

export default function FAQList() {
  return (
    <div className="bg-[#f7f5f1] pb-20 sm:pb-24 lg:pb-28">
      <div className="mx-auto max-w-[900px] space-y-14 px-5 sm:px-8">
        {topics.map(topic => (
          <section key={topic.id} id={topic.id} className="scroll-mt-28">
            <h2 className="mb-5 font-serif text-3xl font-bold text-[#123f55]">{topic.title}</h2>
            {topic.questions.map(({question, answer}, i) => (
              <details key={question} open={i === 0} className="group mb-3 rounded-[20px] border border-[#e2ddd5] bg-white open:border-[#e7ae3c]">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 px-6 py-5 font-serif text-lg font-bold text-[#123f55] [&::-webkit-details-marker]:hidden">
                  {question}
                  <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-[#edf4f5] text-[#14596a] before:content-['+'] group-open:before:content-['−']" />
                </summary>
                <p className="px-6 pb-6 leading-7 text-[#465961]">{answer}</p>
              </details>
            ))}
            <Link className="mt-2 inline-block font-semibold text-[#14596a] underline underline-offset-4" href={topic.link}>{topic.label} →</Link>
          </section>
        ))}
      </div>
    </div>
  );
}
