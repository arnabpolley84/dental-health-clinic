import {COMMON_DENTAL_PROBLEMS, TREATMENT_STEPS} from '../data/clinicData';
import {ClinicImage} from './ClinicImage';
import {DentalProblemIllustration} from './DentalProblemIllustration';
import {TypedText} from './TypedText';

interface ProblemsAndJourneySectionProps {
  onBookAppointment: (concern?: string) => void;
}

export function ProblemsAndJourneySection({
  onBookAppointment,
}: ProblemsAndJourneySectionProps) {
  return (
    <>
      {/* Common Dental Problems Section */}
      <section className="bg-white py-16 sm:py-20 lg:py-24 border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-14">
            <p className="text-sm font-semibold text-teal-700 mb-2">
              <TypedText text="Patient Dental Education" inline />
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mb-4">
              <TypedText text="Understanding Your Dental Health" delay={60} />
            </h2>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              <TypedText
                text="Recognizing common oral health concerns early helps you discuss timely, comfortable dental care during your consultation."
                delay={120}
              />
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {COMMON_DENTAL_PROBLEMS.map((problem, index) => (
              <div
                key={problem.id}
                className="bg-[#FAFDFE] border border-slate-200/85 rounded-2xl p-6 flex flex-col justify-between hover:border-teal-300 transition-colors"
              >
                <div>
                  <div className="mb-5">
                    <DentalProblemIllustration kind={problem.kind} />
                  </div>
                  <h3 className="font-display text-xl font-bold text-slate-900 mb-2.5">
                    <TypedText text={problem.title} delay={index * 50 + 40} />
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-5">
                    <TypedText text={problem.description} delay={index * 50 + 90} />
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onBookAppointment(`Consultation regarding ${problem.title}`)}
                  className="self-start text-sm font-semibold text-teal-700 hover:text-teal-900 underline underline-offset-4 cursor-pointer py-1"
                >
                  <TypedText text="Discuss During Consultation" inline delay={index * 45 + 120} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Step-by-Step Dental Treatment Process */}
      <section className="bg-[#0B3B46] text-white py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16">
            <p className="text-sm font-semibold text-teal-200 tracking-wide mb-2">
              <TypedText text="Step-by-Step Care Process" inline />
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4">
              <TypedText text="Your Journey Towards Better Dental Health" delay={60} />
            </h2>
            <p className="text-base sm:text-lg text-teal-100/90 leading-relaxed">
              <TypedText
                text="From initial conversation to gentle care and follow-up guidance, every step is clear and unhurried."
                delay={120}
              />
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {TREATMENT_STEPS.map((item, index) => (
              <div
                key={item.step}
                className="bg-[#114A57] border border-teal-700/60 rounded-2xl overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-teal-950 relative">
                  <ClinicImage
                    src={item.image}
                    alt={item.imageAlt}
                    className="w-full h-full object-cover"
                    fallbackLabel={`Step ${item.step}`}
                  />
                  <div className="absolute top-3 left-3 bg-[#0B3B46]/90 backdrop-blur-xs text-teal-200 font-display font-bold text-xs tracking-wide px-3 py-1.5 rounded-lg tabular-nums">
                    <TypedText text={`Step ${item.step}`} inline delay={index * 60} />
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="font-display text-lg sm:text-xl font-bold text-white tracking-wide mb-2.5">
                    <TypedText text={item.title} delay={index * 60 + 50} />
                  </h3>
                  <p className="text-sm sm:text-base text-teal-100/90 leading-relaxed">
                    <TypedText text={item.description} delay={index * 60 + 100} />
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
