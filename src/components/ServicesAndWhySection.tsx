import {
  ArrowRight,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Users,
  Wallet,
  Star,
} from 'lucide-react';
import {
  CLINIC_INFO,
  DENTAL_SERVICES,
  WHY_CHOOSE_FEATURES,
} from '../data/clinicData';
import {ClinicImage} from './ClinicImage';
import {TypedText} from './TypedText';

interface ServicesAndWhySectionProps {
  onSelectService: (serviceTitle: string) => void;
}

const FEATURE_ICONS = [
  HeartHandshake,
  ShieldCheck,
  Wallet,
  Stethoscope,
  Sparkles,
  Users,
];

export function ServicesAndWhySection({onSelectService}: ServicesAndWhySectionProps) {
  return (
    <>
      {/* Dental Services Section */}
      <section id="services" className="bg-white py-16 sm:py-20 lg:py-24 border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-14">
            <p className="text-sm font-semibold text-teal-700 mb-2">
              <TypedText text={`${CLINIC_INFO.name} · ${CLINIC_INFO.bengaliName}`} inline />
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mb-4">
              <TypedText text="Our Dental Services" delay={60} />
            </h2>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-3">
              <TypedText
                text="Comprehensive Dental Care for Healthy Teeth and Beautiful Smiles"
                delay={120}
              />
            </p>
            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
              <TypedText
                text="Root canal treatment, teeth cleaning, and dental fillings are highlighted in patient feedback. Additional categories below are provided for clinic verification."
                delay={180}
              />
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {DENTAL_SERVICES.map((service, index) => (
              <article
                key={service.id}
                className="group bg-white border border-slate-200/90 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all duration-200 hover:-translate-y-1 flex flex-col"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
                  <ClinicImage
                    src={service.image}
                    alt={service.imageAlt}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    fallbackLabel={service.title}
                  />
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <p
                    className={`text-xs font-medium mb-2 ${
                      service.confirmedInReviews ? 'text-teal-700' : 'text-slate-500'
                    }`}
                  >
                    <TypedText text={service.note} delay={index * 50} />
                  </p>

                  <h3 className="font-display text-xl font-bold text-slate-900 mb-2.5">
                    <TypedText text={service.title} delay={index * 60 + 40} />
                  </h3>

                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6 flex-1">
                    <TypedText text={service.description} delay={index * 60 + 90} />
                  </p>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => onSelectService(service.title)}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-teal-700 hover:text-teal-900 transition-colors cursor-pointer whitespace-nowrap py-1 focus-visible:outline-2 focus-visible:outline-teal-700 rounded-sm"
                    >
                      <TypedText text="Book Appointment" inline delay={index * 50 + 120} />
                      <ArrowRight
                        className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* About & Why Choose Dental Health Clinic */}
      <section
        id="about"
        className="bg-[#F2F8F9] py-16 sm:py-20 lg:py-24 border-b border-slate-200/70"
      >
        <div id="why-choose" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-12 sm:mb-14">
            <div className="lg:col-span-8">
              <p className="text-sm font-semibold text-teal-700 mb-2">
                <TypedText
                  text={`About ${CLINIC_INFO.name} (${CLINIC_INFO.bengaliName}) · ${CLINIC_INFO.doctorName}`}
                  inline
                />
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mb-4">
                <TypedText text="Why Choose Dental Health Clinic?" delay={60} />
              </h2>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                <TypedText
                  text="Your oral health deserves attention, comfort, and quality care. We aim to make every dental visit a positive experience."
                  delay={120}
                />
              </p>
            </div>

            {/* Prominent Google Rating Card */}
            <div className="lg:col-span-4">
              <div className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-xs">
                <div className="flex items-center gap-1.5 text-amber-500 mb-2" aria-hidden="true">
                  {Array.from({length: 5}).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                  ))}
                </div>
                <p className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums">
                  <TypedText text={`${CLINIC_INFO.googleRatingDisplay} Google Rating`} delay={80} />
                </p>
                <p className="text-sm font-medium text-slate-600 mt-1 tabular-nums">
                  <TypedText text={`${CLINIC_INFO.totalReviews} Patient Reviews`} delay={140} />
                </p>
                <p className="text-xs text-slate-500 mt-2">
                  <TypedText text={`${CLINIC_INFO.neighborhood} · Opens ${CLINIC_INFO.openingTime}`} delay={180} />
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_FEATURES.map((feature, index) => {
              const IconComponent = FEATURE_ICONS[index % FEATURE_ICONS.length];
              return (
                <div
                  key={feature.number}
                  className="bg-white border border-slate-200/80 rounded-2xl p-6 sm:p-7 hover:border-teal-300 transition-colors flex flex-col"
                >
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-11 h-11 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center">
                      <IconComponent className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="font-display text-sm font-semibold text-teal-700 tabular-nums">
                      <TypedText text={feature.number} inline delay={index * 45} />
                    </span>
                  </div>

                  <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 mb-2.5">
                    <TypedText text={feature.title} delay={index * 55 + 40} />
                  </h3>

                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    <TypedText text={feature.description} delay={index * 55 + 90} />
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
