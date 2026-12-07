import {FormEvent, useEffect, useState} from 'react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  AlertCircle,
} from 'lucide-react';
import {CLINIC_INFO} from '../data/clinicData';
import {TypedText} from './TypedText';

interface AppointmentSectionProps {
  preselectedConcern: string;
}

interface FormValues {
  fullName: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  concern: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  date?: string;
  time?: string;
}

const TIME_SLOTS = [
  '10:30 AM - 12:00 PM',
  '12:00 PM - 02:00 PM',
  '04:00 PM - 06:00 PM',
  '06:00 PM - 08:00 PM',
];

export function AppointmentSection({preselectedConcern}: AppointmentSectionProps) {
  const todayIso = new Date().toISOString().split('T')[0];

  const [values, setValues] = useState<FormValues>({
    fullName: '',
    phone: '',
    email: '',
    date: todayIso,
    time: TIME_SLOTS[0],
    concern: preselectedConcern || '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<FormValues | null>(null);

  useEffect(() => {
    if (preselectedConcern) {
      setValues((prev) => ({
        ...prev,
        concern: preselectedConcern,
      }));
      setSubmittedData(null);
    }
  }, [preselectedConcern]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!values.fullName.trim() || values.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    const digitsOnly = values.phone.replace(/\D/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }

    if (values.email.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(values.email.trim())) {
        nextErrors.email = 'Please enter a valid email address or leave this field blank.';
      }
    }

    if (!values.date) {
      nextErrors.date = 'Please select a preferred appointment date.';
    }

    if (!values.time) {
      nextErrors.time = 'Please select a preferred appointment time.';
    }

    return nextErrors;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmittedData({...values});
  };

  const buildWhatsAppHref = (data: FormValues) => {
    const messageLines = [
      `Hello ${CLINIC_INFO.name}, I would like to request a dental appointment.`,
      `Name: ${data.fullName.trim()}`,
      `Phone: ${data.phone.trim()}`,
      data.email.trim() ? `Email: ${data.email.trim()}` : null,
      `Preferred Date: ${data.date}`,
      `Preferred Time: ${data.time}`,
      data.concern.trim() ? `Dental Concern: ${data.concern.trim()}` : null,
    ].filter(Boolean);

    return `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
      messageLines.join('\n'),
    )}`;
  };

  const directWhatsAppHref = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${CLINIC_INFO.name}, I would like to inquire about booking a dental appointment.`,
  )}`;

  return (
    <section
      id="appointment"
      className="bg-gradient-to-b from-[#EAF5F7] to-[#F7FBFC] py-16 sm:py-20 lg:py-24 border-b border-slate-200/70 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Clinic Information & Direct Contact Options */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-teal-700 mb-2">
              <TypedText text={`${CLINIC_INFO.name} · ${CLINIC_INFO.bengaliName}`} inline />
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mb-4">
              <TypedText text="Book Your Dental Appointment Today" delay={60} />
            </h2>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-8">
              <TypedText
                text="Take the first step towards better dental health. Get in touch with Dental Health Clinic to discuss your dental care requirements."
                delay={120}
              />
            </p>

            <div className="bg-white border border-slate-200/90 rounded-2xl p-6 sm:p-7 space-y-5 shadow-xs mb-6">
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900">
                  <TypedText text={CLINIC_INFO.name} />
                </h3>
                <p className="font-bengali text-sm font-medium text-teal-800 mt-0.5">
                  <TypedText text={CLINIC_INFO.bengaliName} />
                </p>
                <p className="text-sm text-slate-600 mt-1">
                  <TypedText text={`Consultation with ${CLINIC_INFO.doctorName}`} />
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 space-y-4 text-sm text-slate-700">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <TypedText text={CLINIC_INFO.shortAddress} />
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-teal-700 shrink-0" aria-hidden="true" />
                  <a
                    href={CLINIC_INFO.phoneHref}
                    className="font-semibold text-slate-900 hover:text-teal-800 tabular-nums"
                  >
                    <TypedText text={`Phone: ${CLINIC_INFO.phoneDisplay}`} inline />
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-teal-700 shrink-0" aria-hidden="true" />
                  <span className="tabular-nums">
                    <TypedText text={`Opening Time: ${CLINIC_INFO.openingTime}`} inline />
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={CLINIC_INFO.phoneHref}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] text-sm font-semibold text-teal-900 bg-white hover:bg-teal-50 border border-teal-200 rounded-xl transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-teal-700" aria-hidden="true" />
                <TypedText text="Call Now" inline />
              </a>

              <a
                href={directWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-xl transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <TypedText text="WhatsApp Clinic" inline />
              </a>
            </div>
          </div>

          {/* Right Column: Validated Appointment Request Form */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-slate-200/90 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-sm">
              {submittedData ? (
                <div className="space-y-6" role="status" aria-live="polite">
                  <div className="flex items-start gap-3.5">
                    <CheckCircle2
                      className="w-7 h-7 text-teal-700 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-2xl font-bold text-slate-900 mb-2">
                        <TypedText text="Appointment Request Prepared" immediate />
                      </h3>
                      <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                        <TypedText
                          text="Your request details have been validated. To confirm your preferred slot with Dental Health Clinic directly, send your prefilled request on WhatsApp or call 089849 22885."
                          immediate
                          speed={8}
                        />
                      </p>
                    </div>
                  </div>

                  <div className="bg-[#F4FAFB] border border-slate-200 rounded-xl p-5 text-sm space-y-2 text-slate-700">
                    <p>
                      <span className="font-semibold text-slate-900">Patient Name: </span>
                      {submittedData.fullName}
                    </p>
                    <p className="tabular-nums">
                      <span className="font-semibold text-slate-900">Phone Number: </span>
                      {submittedData.phone}
                    </p>
                    {submittedData.email ? (
                      <p>
                        <span className="font-semibold text-slate-900">Email: </span>
                        {submittedData.email}
                      </p>
                    ) : null}
                    <p className="tabular-nums">
                      <span className="font-semibold text-slate-900">Preferred Slot: </span>
                      {submittedData.date} · {submittedData.time}
                    </p>
                    {submittedData.concern ? (
                      <p>
                        <span className="font-semibold text-slate-900">Dental Concern: </span>
                        {submittedData.concern}
                      </p>
                    ) : null}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href={buildWhatsAppHref(submittedData)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] text-sm sm:text-base font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-xl transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <TypedText text="Send Request via WhatsApp" immediate inline />
                    </a>

                    <a
                      href={CLINIC_INFO.phoneHref}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] text-sm font-semibold text-teal-900 bg-teal-50 hover:bg-teal-100 border border-teal-200 rounded-xl transition-colors whitespace-nowrap"
                    >
                      <Phone className="w-4 h-4 text-teal-700" aria-hidden="true" />
                      <TypedText text="Call Clinic" immediate inline />
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSubmittedData(null)}
                    className="text-sm font-medium text-slate-600 hover:text-teal-800 underline underline-offset-4 cursor-pointer"
                  >
                    <TypedText text="Edit appointment request details" immediate inline />
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="mb-2">
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                      <TypedText text="Request an Appointment" />
                    </h3>
                    <p className="text-sm text-slate-600 mt-1">
                      <TypedText text="Fields marked with * are required. Opens at 10:30 AM." />
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-sm font-medium text-slate-800 mb-1.5"
                      >
                        Full Name <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        required
                        value={values.fullName}
                        onChange={(e) => {
                          setValues({...values, fullName: e.target.value});
                          if (errors.fullName) setErrors({...errors, fullName: undefined});
                        }}
                        placeholder="Enter your full name"
                        className={`w-full px-4 py-3 min-h-[46px] text-sm text-slate-900 bg-white border rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-700/25 focus:border-teal-700 ${
                          errors.fullName ? 'border-red-500' : 'border-slate-300'
                        }`}
                      />
                      {errors.fullName ? (
                        <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          {errors.fullName}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-sm font-medium text-slate-800 mb-1.5"
                      >
                        Phone Number <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        value={values.phone}
                        onChange={(e) => {
                          setValues({...values, phone: e.target.value});
                          if (errors.phone) setErrors({...errors, phone: undefined});
                        }}
                        placeholder="e.g. 98300 00000"
                        className={`w-full px-4 py-3 min-h-[46px] text-sm text-slate-900 bg-white border rounded-xl tabular-nums focus:outline-none focus:ring-2 focus:ring-teal-700/25 focus:border-teal-700 ${
                          errors.phone ? 'border-red-500' : 'border-slate-300'
                        }`}
                      />
                      {errors.phone ? (
                        <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          {errors.phone}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Email Address <span className="text-slate-400 font-normal">(optional)</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={values.email}
                      onChange={(e) => {
                        setValues({...values, email: e.target.value});
                        if (errors.email) setErrors({...errors, email: undefined});
                      }}
                      placeholder="you@example.com"
                      className={`w-full px-4 py-3 min-h-[46px] text-sm text-slate-900 bg-white border rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-700/25 focus:border-teal-700 ${
                        errors.email ? 'border-red-500' : 'border-slate-300'
                      }`}
                    />
                    {errors.email ? (
                      <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        {errors.email}
                      </p>
                    ) : null}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="date"
                        className="block text-sm font-medium text-slate-800 mb-1.5"
                      >
                        Preferred Appointment Date <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="date"
                        name="date"
                        type="date"
                        min={todayIso}
                        required
                        value={values.date}
                        onChange={(e) => {
                          setValues({...values, date: e.target.value});
                          if (errors.date) setErrors({...errors, date: undefined});
                        }}
                        className={`w-full px-4 py-3 min-h-[46px] text-sm text-slate-900 bg-white border rounded-xl tabular-nums focus:outline-none focus:ring-2 focus:ring-teal-700/25 focus:border-teal-700 ${
                          errors.date ? 'border-red-500' : 'border-slate-300'
                        }`}
                      />
                      {errors.date ? (
                        <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          {errors.date}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label
                        htmlFor="time"
                        className="block text-sm font-medium text-slate-800 mb-1.5"
                      >
                        Preferred Appointment Time <span className="text-red-600">*</span>
                      </label>
                      <select
                        id="time"
                        name="time"
                        required
                        value={values.time}
                        onChange={(e) => {
                          setValues({...values, time: e.target.value});
                          if (errors.time) setErrors({...errors, time: undefined});
                        }}
                        className={`w-full px-4 py-3 min-h-[46px] text-sm text-slate-900 bg-white border rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-700/25 focus:border-teal-700 ${
                          errors.time ? 'border-red-500' : 'border-slate-300'
                        }`}
                      >
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                      {errors.time ? (
                        <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          {errors.time}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="concern"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Dental Concern / Message
                    </label>
                    <textarea
                      id="concern"
                      name="concern"
                      rows={3}
                      value={values.concern}
                      onChange={(e) => setValues({...values, concern: e.target.value})}
                      placeholder="Briefly describe your dental concern (e.g., tooth pain, cleaning, filling, root canal consultation)"
                      className="w-full px-4 py-3 text-sm text-slate-900 bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-700/25 focus:border-teal-700"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 min-h-[52px] text-base font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-xl shadow-sm transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <TypedText text="Request an Appointment" inline />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
