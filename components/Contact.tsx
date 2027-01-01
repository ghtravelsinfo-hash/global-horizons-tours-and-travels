import { Phone, Mail, MapPin, MessageCircle, Clock3, ExternalLink } from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#faf9f5] px-6 py-10 md:px-10 md:py-12 lg:px-20"
    >
      {/* Decorative Background */}
      <div className="pointer-events-none absolute left-[-100px] top-20 h-72 w-72 rounded-full bg-[#14596a]/5 blur-3xl" />

      <div className="pointer-events-none absolute bottom-0 right-[-100px] h-80 w-80 rounded-full bg-[#dc6945]/5 blur-3xl" />

      <div className="relative mx-auto max-w-[1200px]">

        {/* ================= HEADER ================= */}
        <div className="mb-6 text-center md:mb-8">
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#dc6945]/60" />

            <span className="h-2 w-2 rotate-45 bg-[#dc6945]" />

            <span className="h-px w-10 bg-[#dc6945]/60" />
          </div>

          <p className="text-[12px] font-semibold tracking-[2.5px] text-[#14596a]">
            LET&apos;S PLAN YOUR NEXT JOURNEY
          </p>

          <h2 className="mt-4 font-serif text-4xl font-bold text-[#123f55] md:text-5xl lg:text-[56px]">
            Contact Us
          </h2>

          <p className="mx-auto mt-5 max-w-[620px] text-[15px] leading-7 text-gray-600 md:text-[16px]">
            Tell us where you would like to go, and our travel specialists will
            help you create a journey designed around your preferences.
          </p>
        </div>

        {/* ================= MAIN CARD ================= */}
        <div className="overflow-hidden rounded-[28px] border border-gray-200 bg-white shadow-[0_25px_80px_rgba(18,63,85,0.08)]">

          <div className="grid grid-cols-1">

            {/* ================= RIGHT SIDE ================= */}
            <div className="bg-[#f4f2ed] p-7 md:p-10 lg:p-12">

              {/* Heading */}
              <div className="mb-7">
                <p className="text-xs font-semibold tracking-[2px] text-[#dc6945]">
                  FIND US
                </p>

                <h3 className="mt-3 font-serif text-3xl font-bold text-[#123f55]">
                  Our Operational Base
                </h3>
              </div>

              {/* MAP */}
              <div className="relative h-[400px] overflow-hidden rounded-[20px] shadow-[0_15px_40px_rgba(0,0,0,0.12)]">

                <iframe
                  title="Global Tours Location"
                  src="https://www.google.com/maps?q=19.8952399,75.3417461&z=17&output=embed"
                  className="absolute inset-0 h-full w-full border-0"
                  loading="lazy"
                />

                {/* Location Card */}
                <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/70 bg-white/95 p-5 shadow-xl backdrop-blur-md">

                  <div className="flex gap-4">

                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#e7eef0]">
                      <MapPin
                        size={22}
                        className="text-[#14596a]"
                      />
                    </div>

                    <div className="min-w-0">
                      <h4 className="font-serif text-lg font-bold text-[#123f55]">
                        Chhatrapati Sambhajinagar
                      </h4>

                      <p className="mt-1 text-sm leading-5 text-gray-600">
                        Maharashtra, India
                      </p>

                      <a
                        href="https://www.google.com/maps/search/?api=1&query=19.8952399,75.3417461"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-2 text-xs font-semibold tracking-[1px] text-[#14596a] transition hover:text-[#dc6945]"
                      >
                        GET DIRECTIONS

                        <ExternalLink size={14} />
                      </a>
                    </div>

                  </div>
                </div>

              </div>

              {/* ================= INFORMATION ================= */}
              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">

                {/* 24/7 Availability */}
<div className="relative overflow-hidden rounded-2xl border border-[#dce6e8] bg-white p-6 shadow-[0_12px_35px_rgba(18,63,85,0.06)]">

  {/* Decorative Background */}
  <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#d9a737]/10 blur-2xl" />

  <div className="relative">

    {/* Header */}
    <div className="flex items-center gap-4">

      <div className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-[#14596a] text-white shadow-[0_8px_20px_rgba(20,89,106,0.18)]">

        <Clock3 size={20} />

        {/* Online Indicator */}
        <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-white bg-[#d9a737]" />

      </div>

      <div>
        <p className="text-[10px] font-bold uppercase tracking-[1.8px] text-[#d9a737]">
          Always Available
        </p>

        <h4 className="mt-1 font-serif text-[18px] font-bold text-[#123f55]">
          Available 24 × 7
        </h4>
      </div>

    </div>


    {/* Divider */}
    <div className="my-5 h-px bg-gradient-to-r from-[#14596a]/15 via-[#d9a737]/30 to-transparent" />


    {/* Content */}
    <div className="flex items-center gap-3">

      {/* Status */}
      <div className="flex items-center gap-2 rounded-full bg-[#14596a]/7 px-3 py-2">

        <span className="relative flex h-2.5 w-2.5">

          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#32a36b] opacity-40" />

          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#32a36b]" />

        </span>

        <span className="text-[10px] font-bold uppercase tracking-[1.3px] text-[#14596a]">
          We&apos;re Online
        </span>

      </div>

    </div>


    <p className="mt-4 text-[13px] leading-6 text-[#728084]">
      Our travel assistance team is available around the clock to help you
      plan your journey and answer your travel enquiries.
    </p>


    {/* Bottom Premium Text */}
    <div className="mt-5 flex items-center gap-3">

      <span className="h-px flex-1 bg-[#e5e9e8]" />

      <span className="text-[9px] font-bold uppercase tracking-[1.6px] text-[#9aa5a7]">
        Travel Support Anytime
      </span>

      <span className="h-px flex-1 bg-[#e5e9e8]" />

    </div>

  </div>

</div>

                {/* Contact Details */}
                <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">

                  <h4 className="text-[13px] font-semibold tracking-[1px] text-[#123f55]">
                    CONTACT DETAILS
                  </h4>

                  <div className="mt-5 space-y-5">

                    <a
                      href="tel:+917770069004"
                      className="group flex items-center gap-3"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e7eef0] transition group-hover:bg-[#14596a]">
                        <Phone
                          size={18}
                          className="text-[#14596a] transition group-hover:text-white"
                        />
                      </div>

                      <div>
                        <p className="text-xs text-gray-500">
                          PHONE
                        </p>

                        <p className="text-sm font-medium text-gray-800">
                          +91 77700 69004
                        </p>
                      </div>
                    </a>

                    <a
                      href="mailto:ghtravelsinfo@gmail.com"
                      className="group flex items-center gap-3"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e7eef0] transition group-hover:bg-[#14596a]">
                        <Mail
                          size={18}
                          className="text-[#14596a] transition group-hover:text-white"
                        />
                      </div>

                      <div>
                        <p className="text-xs text-gray-500">
                          EMAIL
                        </p>

                        <p className="text-sm font-medium text-gray-800">
                          ghtravelsinfo@gmail.com
                        </p>
                      </div>
                    </a>


                     {/* WHATSAPP */}
  <a
    href="https://wa.me/917770069004"
    target="_blank"
    rel="noopener noreferrer"
    className="group flex items-center gap-3"
  >
    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e7eef0] transition group-hover:bg-[#25D366]">
      <MessageCircle
        size={18}
        className="text-[#25D366] transition group-hover:text-white"
      />
    </div>

    <div>
      <p className="text-xs text-gray-500">
        WHATSAPP
      </p>

      <p className="text-sm font-medium text-gray-800">
        +91 77700 69004
      </p>
    </div>
  </a>

                  </div>
                </div>

              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}