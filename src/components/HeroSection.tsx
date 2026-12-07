import {Phone, Star, Clock, MapPin, Calendar} from 'lucide-react';
import {CLINIC_IMAGES, CLINIC_INFO} from '../data/clinicData';
import {ClinicImage} from './ClinicImage';
import {TypedText} from './TypedText';

interface HeroSectionProps {
  onBookAppointment: () => void;
}

export function HeroSection({onBookAppointment}: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative bg-gradient-to-br from-white via-[#F3FAFB] to-[#E6F3F5] border-b border-slate-200/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Core Proposition & Action */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-medium text-teal-800 mb-3">
              <span className="font-bengali font-semibold">
                <TypedText text={CLINIC_INFO.bengaliName} immediate inline speed={20} />
              </span>
              <span aria-hidden="true" className="text-slate-400">
                ·
              </span>
              <span>
                <TypedText text={CLINIC_INFO.neighborhood} immediate inline delay={80} speed={20} />
              </span>
            </div>

            <p className="text-sm sm:text-base font-semibold tracking-wide text-teal-700 mb-2">
              <TypedText text="Your Smile Deserves Expert Care" immediate delay={100} speed={18} />
            </p>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-[44px] xl:text-[50px] font-bold tracking-tight text-slate-900 leading-[1.14] mb-5">
              <TypedText
                text="Complete Dental Care for a Healthier, Brighter Smile"
                immediate
                delay={180}
                speed={16}
                showCursor
              />
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mb-6">
              <TypedText
                text="Experience comfortable, patient-focused dental care at Dental Health Clinic, Mukundapur. Our aim is to help you maintain healthy teeth, beautiful smiles, and lasting oral hygiene."
                immediate
                delay={280}
                speed={9}
              />
            </p>

            {/* Unboxed Google Rating & Clinic Anchor */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 py-3.5 px-4 bg-white/85 border border-slate-200/80 rounded-xl mb-7 max-w-2xl">
              <div className="flex items-center gap-1.5">
                <div className="flex items-center text-amber-500" aria-hidden="true">
                  {Array.from({length: 5}).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <span className="font-semibold text-sm text-slate-900 tabular-nums">
                  <TypedText text={`${CLINIC_INFO.googleRating} Google Rating`} immediate inline delay={320} />
                </span>
              </div>
              <span aria-hidden="true" className="text-slate-300 hidden sm:inline">
                |
              </span>
              <span className="text-sm font-medium text-slate-700 tabular-nums">
                <TypedText
                  text={`${CLINIC_INFO.totalReviews} Google Reviews`}
                  immediate
                  inline
                  delay={360}
                />
              </span>
              <span aria-hidden="true" className="text-slate-300 hidden sm:inline">
                |
              </span>
              <span className="text-sm font-medium text-teal-800">
                <TypedText text={CLINIC_INFO.name} immediate inline delay={400} />
              </span>
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-6">
              <button
                type="button"
                onClick={onBookAppointment}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] text-sm sm:text-base font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-xl shadow-sm transition-all cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
              >
                <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                <TypedText text="Book an Appointment" immediate inline delay={420} speed={18} />
              </button>

              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] text-sm sm:text-base font-semibold text-teal-900 bg-white hover:bg-teal-50 border border-teal-200 rounded-xl transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
              >
                <Phone className="w-4 h-4 shrink-0 text-teal-700" aria-hidden="true" />
                <TypedText
                  text={`Call Now · ${CLINIC_INFO.phoneDisplay}`}
                  immediate
                  inline
                  delay={460}
                  speed={18}
                />
              </a>
            </div>

            {/* Trust Indicator Line */}
            <p className="text-xs sm:text-sm font-medium text-slate-600 leading-relaxed">
              <TypedText
                text="Patient-Focused Dental Care  |  Comfortable Environment  |  Affordable Treatment"
                immediate
                delay={500}
                speed={10}
              />
            </p>
          </div>

          {/* Right Column: High-Impact Clinical Photography */}
          <div className="lg:col-span-5 flex">
            <div className="relative w-full rounded-2xl overflow-hidden bg-white border border-slate-200/80 shadow-sm flex flex-col">
              <div className="relative flex-1 min-h-[280px] sm:min-h-[360px] lg:min-h-0">
                <ClinicImage
                  src={CLINIC_IMAGES.hero}
                  alt="Dentist consulting with a smiling patient at Dental Health Clinic in Mukundapur, Kolkata"
                  eager
                  className="w-full h-full object-cover lg:absolute lg:inset-0"
                  fallbackLabel="Dental Health Clinic · Mukundapur"
                />
                <div
                  className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/45 to-transparent p-5 sm:p-6 text-white"
                  aria-hidden="false"
                >
                  <p className="text-xs font-medium text-teal-200 mb-1">
                    <TypedText text={CLINIC_INFO.doctorName} immediate inline delay={320} />
                  </p>
                  <p className="font-display text-base sm:text-lg font-semibold leading-snug">
                    <TypedText
                      text={`${CLINIC_INFO.name} · ${CLINIC_INFO.neighborhood}`}
                      immediate
                      inline
                      delay={380}
                    />
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Credibility Strip Below Split */}
        <div className="mt-10 pt-8 border-t border-slate-200/80 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="bg-white border border-slate-200/80 rounded-xl p-4 sm:p-5 flex items-start gap-3.5">
            <Star className="w-5 h-5 text-amber-500 fill-current shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-display font-bold text-lg text-slate-900 tabular-nums">
                <TypedText text={`${CLINIC_INFO.googleRatingDisplay} Google Rating`} delay={100} />
              </p>
              <p className="text-sm text-slate-600 tabular-nums">
                <TypedText text={`Based on ${CLINIC_INFO.totalReviews} patient reviews`} delay={160} />
              </p>
            </div>
          </div>

          <div className="bg-white border border-slate-200/80 rounded-xl p-4 sm:p-5 flex items-start gap-3.5">
            <Clock className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-display font-bold text-lg text-slate-900 tabular-nums">
                <TypedText text={`Opens ${CLINIC_INFO.openingTime}`} delay={140} />
              </p>
              <p className="text-sm text-slate-600">
                <TypedText text="Convenient morning appointments" delay={200} />
              </p>
            </div>
          </div>

          <div className="bg-white border border-slate-200/80 rounded-xl p-4 sm:p-5 flex items-start gap-3.5">
            <MapPin className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-display font-bold text-lg text-slate-900">
                <TypedText text="Mukundapur, Kolkata" delay={180} />
              </p>
              <p className="text-sm text-slate-600">
                <TypedText text="Stadium Nagar, Stadium Colony" delay={240} />
              </p>
            </div>
          </div>

          <div className="bg-white border border-slate-200/80 rounded-xl p-4 sm:p-5 flex items-start gap-3.5">
            <Phone className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-display font-bold text-lg text-slate-900 tabular-nums">
                <TypedText text={CLINIC_INFO.phoneDisplay} delay={220} />
              </p>
              <p className="text-sm text-slate-600">
                <TypedText text="Call or WhatsApp booking" delay={280} />
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
