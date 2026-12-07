import {useState} from 'react';
import {
  ChevronDown,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Star,
  Calendar,
} from 'lucide-react';
import {
  CLINIC_INFO,
  DENTAL_SERVICES,
  FAQ_ITEMS,
  NAV_LINKS,
  PATIENT_REVIEWS,
} from '../data/clinicData';
import {TypedText} from './TypedText';

interface ReviewsContactFaqFooterProps {
  onBookAppointment: () => void;
}

export function ReviewsContactFaqFooter({
  onBookAppointment,
}: ReviewsContactFaqFooterProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const directWhatsAppHref = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${CLINIC_INFO.name}, I would like to inquire about an appointment.`,
  )}`;

  const scrollToSection = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({behavior: 'smooth'});
    }
  };

  return (
    <>
      {/* Patient Testimonials / Google Reviews Section */}
      <section
        id="reviews"
        className="bg-white py-16 sm:py-20 lg:py-24 border-b border-slate-200/70 scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-teal-700 mb-2">
                <TypedText text="Patient Feedback" inline />
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mb-4">
                <TypedText text="What Our Patients Say About Us" delay={60} />
              </h2>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                <TypedText
                  text="Patient satisfaction and positive experiences are important to us. Explore feedback shared by visitors to Dental Health Clinic."
                  delay={120}
                />
              </p>
            </div>

            <div className="bg-[#F4FAFB] border border-slate-200 rounded-2xl px-6 py-4 flex items-center gap-4 shrink-0">
              <div>
                <div className="flex items-center gap-1 text-amber-500 mb-1" aria-hidden="true">
                  {Array.from({length: 5}).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="font-display text-xl font-bold text-slate-900 tabular-nums">
                  <TypedText text={`${CLINIC_INFO.googleRating} Google Rating`} inline />
                </p>
                <p className="text-xs font-medium text-slate-600 tabular-nums">
                  <TypedText text={`${CLINIC_INFO.totalReviews} Google Reviews`} inline />
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {PATIENT_REVIEWS.map((review, index) => (
              <article
                key={review.id}
                className="bg-[#FAFDFE] border border-slate-200/90 rounded-2xl p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-1 text-amber-500" aria-label="5 out of 5 stars">
                      {Array.from({length: review.rating}).map((_, idx) => (
                        <Star key={idx} className="w-4 h-4 fill-current" aria-hidden="true" />
                      ))}
                    </div>
                    <span className="text-xs font-medium text-slate-500">
                      <TypedText text="Google Review" inline delay={index * 50} />
                    </span>
                  </div>

                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-6">
                    <TypedText text={`"${review.text}"`} delay={index * 60 + 50} />
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-200/70">
                  <p className="font-display font-bold text-base text-slate-900">
                    <TypedText text={review.reviewer} delay={index * 50 + 90} />
                  </p>
                  <p className="text-xs font-medium text-teal-700 mt-0.5">
                    <TypedText text={review.treatmentTag} delay={index * 50 + 120} />
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="text-center">
            <a
              href={CLINIC_INFO.mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] text-sm font-semibold text-teal-900 bg-white hover:bg-teal-50 border border-teal-200 rounded-xl transition-colors whitespace-nowrap"
            >
              <TypedText text="View More Google Reviews" inline />
              <ExternalLink className="w-4 h-4 text-teal-700" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Clinic Location and Contact Section */}
      <section
        id="contact"
        className="bg-[#F2F8F9] py-16 sm:py-20 lg:py-24 border-b border-slate-200/70 scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <p className="text-sm font-semibold text-teal-700 mb-2">
                  <TypedText text="Visit Our Clinic" inline />
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mb-2">
                  <TypedText text={CLINIC_INFO.name} delay={60} />
                </h2>
                <p className="font-bengali text-lg font-semibold text-teal-800 mb-6">
                  <TypedText text={CLINIC_INFO.bengaliName} delay={90} />
                </p>

                <div className="bg-white border border-slate-200/90 rounded-2xl p-6 space-y-4 mb-6">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold text-slate-500 mb-1">
                        <TypedText text="Clinic Address" inline />
                      </p>
                      <p className="text-sm sm:text-base text-slate-800 leading-relaxed">
                        <TypedText text={CLINIC_INFO.address} delay={120} />
                      </p>
                      <p className="text-xs text-slate-500 mt-1">
                        <TypedText text={`Plus Code: ${CLINIC_INFO.plusCode}`} delay={160} />
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 pt-4 border-t border-slate-100">
                    <Phone className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold text-slate-500 mb-1">
                        <TypedText text="Phone" inline />
                      </p>
                      <a
                        href={CLINIC_INFO.phoneHref}
                        className="text-base font-bold text-slate-900 hover:text-teal-800 tabular-nums"
                      >
                        <TypedText text={CLINIC_INFO.phoneDisplay} inline delay={180} />
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 pt-4 border-t border-slate-100">
                    <Clock className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold text-slate-500 mb-1">
                        <TypedText text="Opening Time" inline />
                      </p>
                      <p className="text-sm sm:text-base font-medium text-slate-800 tabular-nums">
                        <TypedText text={`Opens at ${CLINIC_INFO.openingTime}`} inline delay={200} />
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={CLINIC_INFO.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[46px] text-sm font-semibold text-slate-900 bg-white hover:bg-teal-50 border border-slate-200 rounded-xl transition-colors whitespace-nowrap"
                >
                  <Navigation className="w-4 h-4 text-teal-700" aria-hidden="true" />
                  <TypedText text="Get Directions" inline />
                </a>

                <a
                  href={CLINIC_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[46px] text-sm font-semibold text-slate-900 bg-white hover:bg-teal-50 border border-slate-200 rounded-xl transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 text-teal-700" aria-hidden="true" />
                  <TypedText text="Call Now" inline />
                </a>

                <a
                  href={directWhatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[46px] text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-xl transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <TypedText text="WhatsApp" inline />
                </a>

                <button
                  type="button"
                  onClick={onBookAppointment}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[46px] text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-xl transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Calendar className="w-4 h-4" aria-hidden="true" />
                  <TypedText text="Book Appointment" inline />
                </button>
              </div>
            </div>

            {/* Google Map Embed */}
            <div className="lg:col-span-7">
              <div className="w-full h-full min-h-[340px] lg:min-h-[440px] bg-white border border-slate-200/90 rounded-2xl overflow-hidden shadow-xs flex flex-col">
                <iframe
                  title="Dental Health Clinic, 10 Stadium Nagar, Stadium Colony, Mukundapur, Kolkata Location Map"
                  src={CLINIC_INFO.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full flex-1 min-h-[340px] border-0"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions Section */}
      <section
        id="faqs"
        className="bg-white py-16 sm:py-20 lg:py-24 border-b border-slate-200/70 scroll-mt-16"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-sm font-semibold text-teal-700 mb-2">
              <TypedText text="Helpful Answers" inline />
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mb-3">
              <TypedText text="Frequently Asked Questions" delay={60} />
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              <TypedText
                text="General oral care guidance and clinic details to help you prepare for your visit."
                delay={120}
              />
            </p>
          </div>

          <div className="space-y-3">
            {FAQ_ITEMS.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div
                  key={faq.question}
                  className="border border-slate-200 rounded-2xl bg-[#FAFDFE] overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-teal-50/40 transition-colors cursor-pointer"
                  >
                    <span className="font-display font-semibold text-base sm:text-lg text-slate-900">
                      <TypedText text={faq.question} delay={index * 35} />
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-teal-700 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen ? (
                    <div className="px-6 pb-5 pt-1 text-sm sm:text-base text-slate-600 leading-relaxed border-t border-slate-100 bg-white">
                      <TypedText text={faq.answer} immediate speed={7} />
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Premium Clinic Footer */}
      <footer className="bg-[#072A33] text-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-teal-900/80">
            {/* Brand Column */}
            <div className="lg:col-span-4">
              <p className="font-display text-xl font-bold text-white mb-1">
                <TypedText text={CLINIC_INFO.name} />
              </p>
              <p className="font-bengali text-base font-medium text-teal-200 mb-4">
                <TypedText text={CLINIC_INFO.bengaliName} delay={60} />
              </p>
              <p className="text-sm text-slate-300 leading-relaxed mb-5">
                <TypedText
                  text="Patient-focused dental care in Mukundapur, Kolkata with Dr. Suman Maiti. Dedicated to comfortable dental visits, clear guidance, and lasting oral hygiene."
                  delay={100}
                />
              </p>
              <p className="text-xs font-medium text-teal-200 tabular-nums">
                <TypedText
                  text={`${CLINIC_INFO.googleRatingDisplay} Google Rating · ${CLINIC_INFO.totalReviews} Reviews`}
                  delay={140}
                />
              </p>
            </div>

            {/* Quick Navigation Links */}
            <div className="lg:col-span-2">
              <h3 className="font-display text-sm font-semibold text-white tracking-wide mb-4">
                <TypedText text="Quick Links" />
              </h3>
              <ul className="space-y-2.5 text-sm">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(link.href);
                      }}
                      className="text-slate-300 hover:text-teal-200 transition-colors"
                    >
                      <TypedText text={link.label} inline />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Dental Services Links */}
            <div className="lg:col-span-3">
              <h3 className="font-display text-sm font-semibold text-white tracking-wide mb-4">
                <TypedText text="Dental Services" />
              </h3>
              <ul className="space-y-2.5 text-sm">
                {DENTAL_SERVICES.map((service) => (
                  <li key={service.id}>
                    <a
                      href="#services"
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection('#services');
                      }}
                      className="text-slate-300 hover:text-teal-200 transition-colors"
                    >
                      <TypedText text={service.title} inline />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-3 space-y-3 text-sm">
              <h3 className="font-display text-sm font-semibold text-white tracking-wide mb-4">
                <TypedText text="Contact Details" />
              </h3>
              <p className="text-slate-300 leading-relaxed">
                <TypedText text={CLINIC_INFO.address} />
              </p>
              <p className="tabular-nums">
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="text-white font-semibold hover:text-teal-200 transition-colors"
                >
                  <TypedText text={`Phone: ${CLINIC_INFO.phoneDisplay}`} inline />
                </a>
              </p>
              <p className="text-slate-300 tabular-nums">
                <TypedText text={`Opening Time: ${CLINIC_INFO.openingTime}`} inline />
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={CLINIC_INFO.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-teal-200 hover:text-white underline underline-offset-4"
                >
                  <TypedText text="Google Maps Directions" inline />
                </a>
                <a
                  href={directWhatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-emerald-300 hover:text-white underline underline-offset-4"
                >
                  <TypedText text="WhatsApp Contact" inline />
                </a>
              </div>
            </div>
          </div>

          <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
            <p>
              <TypedText text={CLINIC_INFO.copyright} inline />
            </p>
            <p>
              <TypedText text={`${CLINIC_INFO.neighborhood} · Plus Code: ${CLINIC_INFO.plusCode}`} inline />
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
