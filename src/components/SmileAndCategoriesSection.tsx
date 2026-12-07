import {useState} from 'react';
import {Check, ChevronLeft, ChevronRight, ArrowRight} from 'lucide-react';
import {CLINIC_IMAGES, TREATMENT_CATEGORIES} from '../data/clinicData';
import {ClinicImage} from './ClinicImage';
import {TypedText} from './TypedText';

interface SmileAndCategoriesSectionProps {
  onSelectCategory: (categoryTitle: string) => void;
}

const ORAL_HYGIENE_BENEFITS = [
  'Supports healthy, comfortable teeth and gums for daily chewing and speaking.',
  'Regular check-ups help detect cavities and plaque buildup at an early stage.',
  'Professional cleaning removes surface tartar that daily brushing may leave behind.',
  'Consistent oral hygiene habits contribute to fresh breath and lasting confidence.',
];

export function SmileAndCategoriesSection({
  onSelectCategory,
}: SmileAndCategoriesSectionProps) {
  const [comparisonView, setComparisonView] = useState<'hygiene' | 'neglect'>('hygiene');
  const [activeSlide, setActiveSlide] = useState(0);

  const handlePrev = () => {
    setActiveSlide((prev) =>
      prev === 0 ? TREATMENT_CATEGORIES.length - 1 : prev - 1,
    );
  };

  const handleNext = () => {
    setActiveSlide((prev) =>
      prev === TREATMENT_CATEGORIES.length - 1 ? 0 : prev + 1,
    );
  };

  const currentCategory = TREATMENT_CATEGORIES[activeSlide];

  return (
    <>
      {/* Smile Care & Illustrative Oral Health Comparison Section */}
      <section className="bg-[#F4FAFB] py-16 sm:py-20 lg:py-24 border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left: Narrative & Oral Hygiene Benefits */}
            <div className="lg:col-span-6">
              <p className="text-sm font-semibold text-teal-700 mb-2">
                <TypedText text="Oral Hygiene & Smile Wellness" inline />
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mb-4">
                <TypedText text="Bring Back Your Confident Smile" delay={60} />
              </h2>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-7">
                <TypedText
                  text="Taking care of your teeth is an important step towards maintaining your overall oral health and confidence."
                  delay={120}
                />
              </p>

              <ul className="space-y-3.5 mb-8">
                {ORAL_HYGIENE_BENEFITS.map((benefit, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-teal-700 text-white flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    <span className="text-sm sm:text-base text-slate-700 leading-relaxed">
                      <TypedText text={benefit} delay={index * 55 + 140} />
                    </span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => onSelectCategory('Smile Care & Oral Hygiene Consultation')}
                className="inline-flex items-center gap-2 px-6 py-3.5 min-h-[48px] text-sm sm:text-base font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
              >
                <TypedText text="Schedule a Smile Check-Up" inline delay={240} />
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Right: Illustrative Smile Showcase (Explicitly Labelled Illustrative) */}
            <div className="lg:col-span-6">
              <div className="bg-white border border-slate-200/90 rounded-2xl p-5 sm:p-6 shadow-xs">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <span className="text-xs font-semibold text-teal-800">
                    <TypedText text="Illustrative Oral Care Guide" inline />
                  </span>
                  <div
                    role="tablist"
                    aria-label="Illustrative oral care comparison"
                    className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={comparisonView === 'neglect'}
                      onClick={() => setComparisonView('neglect')}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                        comparisonView === 'neglect'
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <TypedText text="Untreated Concerns" inline />
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={comparisonView === 'hygiene'}
                      onClick={() => setComparisonView('hygiene')}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                        comparisonView === 'hygiene'
                          ? 'bg-white text-teal-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <TypedText text="Healthy Oral Care" inline />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-50 flex flex-col">
                    <div className="aspect-[4/3] overflow-hidden">
                      <ClinicImage
                        src={CLINIC_IMAGES.teethCleaning}
                        alt="Illustrative dental hygiene and cleaning care in clinic"
                        className="w-full h-full object-cover"
                        fallbackLabel="Preventive Cleaning Care"
                      />
                    </div>
                    <div className="p-3 bg-white border-t border-slate-100">
                      <p className="text-xs font-semibold text-slate-900">
                        <TypedText text="Routine Clinical Cleaning" />
                      </p>
                      <p className="text-xs text-slate-600 mt-0.5">
                        <TypedText text="Plaque & tartar maintenance" />
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-50 flex flex-col">
                    <div className="aspect-[4/3] overflow-hidden">
                      <ClinicImage
                        src={CLINIC_IMAGES.smileCare}
                        alt="Illustrative portrait showing a healthy natural smile"
                        className="w-full h-full object-cover"
                        fallbackLabel="Healthy Natural Smile"
                      />
                    </div>
                    <div className="p-3 bg-white border-t border-slate-100">
                      <p className="text-xs font-semibold text-slate-900">
                        <TypedText text="Confident Everyday Smile" />
                      </p>
                      <p className="text-xs text-slate-600 mt-0.5">
                        <TypedText text="Supported by regular check-ups" />
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-[#F2F8F9] border border-teal-100 rounded-xl p-4">
                  <p className="text-sm font-semibold text-slate-900 mb-1">
                    <TypedText
                      key={comparisonView}
                      text={
                        comparisonView === 'hygiene'
                          ? 'With Timely Care & Daily Oral Hygiene'
                          : 'When Plaque, Cavities, or Tooth Pain Are Delayed'
                      }
                    />
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    <TypedText
                      key={`desc-${comparisonView}`}
                      text={
                        comparisonView === 'hygiene'
                          ? 'Routine examinations, professional teeth cleaning, and timely fillings help keep natural teeth comfortable and reduce future discomfort.'
                          : 'Delaying care for early cavities, gum irritation, or sensitivity can allow minor dental concerns to worsen over time.'
                      }
                    />
                  </p>
                </div>

                <p className="mt-3 text-[11px] text-slate-500 leading-relaxed">
                  <TypedText text="Note: Images shown are illustrative dental care visuals for patient education, not individual before-and-after clinical case records." />
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dental Treatment Categories Interactive Carousel & Grid */}
      <section className="bg-white py-16 sm:py-20 lg:py-24 border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-teal-700 mb-2">
                <TypedText text="Treatment Categories" inline />
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mb-3">
                <TypedText text="Explore Dental Care Categories" delay={60} />
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                <TypedText
                  text="Select a category below to review what each visit focuses on and book your consultation."
                  delay={120}
                />
              </p>
            </div>

            {/* Carousel Controls */}
            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous dental care category"
                className="w-11 h-11 rounded-xl border border-slate-200 bg-white hover:bg-teal-50 hover:border-teal-300 text-slate-700 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <span className="text-sm font-medium text-slate-600 px-2 tabular-nums">
                {activeSlide + 1} / {TREATMENT_CATEGORIES.length}
              </span>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next dental care category"
                className="w-11 h-11 rounded-xl border border-slate-200 bg-white hover:bg-teal-50 hover:border-teal-300 text-slate-700 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Category Selector Tabs */}
          <div
            role="tablist"
            aria-label="Dental Treatment Categories"
            className="flex flex-wrap gap-2 mb-8"
          >
            {TREATMENT_CATEGORIES.map((category, idx) => (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={activeSlide === idx}
                onClick={() => setActiveSlide(idx)}
                className={`px-4 py-2.5 min-h-[42px] text-sm font-medium rounded-xl border transition-colors cursor-pointer whitespace-nowrap ${
                  activeSlide === idx
                    ? 'bg-teal-700 text-white border-teal-700'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-teal-300 hover:text-teal-800'
                }`}
              >
                <TypedText text={category.title} inline speed={16} />
              </button>
            ))}
          </div>

          {/* Featured Active Category Spotlight */}
          <div className="bg-[#FAFDFE] border border-slate-200/90 rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch mb-8">
            <div className="lg:col-span-6 aspect-[16/10] lg:aspect-auto lg:min-h-[340px] relative bg-slate-100">
              <ClinicImage
                src={currentCategory.image}
                alt={currentCategory.imageAlt}
                className="w-full h-full object-cover lg:absolute lg:inset-0"
                fallbackLabel={currentCategory.title}
              />
            </div>

            <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-center">
              <p className="text-xs sm:text-sm font-semibold text-teal-700 mb-2">
                <TypedText key={`sub-${currentCategory.id}`} text={currentCategory.subtitle} immediate />
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mb-4">
                <TypedText key={`title-${currentCategory.id}`} text={currentCategory.title} immediate />
              </h3>
              <p className="text-base text-slate-600 leading-relaxed mb-7">
                <TypedText
                  key={`desc-${currentCategory.id}`}
                  text={currentCategory.description}
                  immediate
                  speed={10}
                />
              </p>
              <div>
                <button
                  type="button"
                  onClick={() => onSelectCategory(currentCategory.title)}
                  className="inline-flex items-center gap-2 px-6 py-3 min-h-[46px] text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
                >
                  <TypedText text="Book This Consultation" inline />
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Consistent Category Card Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {TREATMENT_CATEGORIES.map((category, idx) => (
              <button
                key={category.id}
                type="button"
                onClick={() => setActiveSlide(idx)}
                className={`text-left p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
                  activeSlide === idx
                    ? 'bg-teal-50/70 border-teal-600'
                    : 'bg-white border-slate-200 hover:border-teal-300'
                }`}
              >
                <div>
                  <p className="text-xs font-semibold text-teal-700 mb-1 tabular-nums">
                    {`0${idx + 1}`}
                  </p>
                  <h4 className="font-display text-sm font-bold text-slate-900 mb-1">
                    <TypedText text={category.title} delay={idx * 40} />
                  </h4>
                </div>
                <p className="text-xs text-slate-600 leading-snug">
                  <TypedText text={category.subtitle} delay={idx * 40 + 40} />
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
