export const CLINIC_INFO = {
  name: 'Dental Health Clinic',
  bengaliName: 'ডেন্টাল হেলথ ক্লিনিক',
  category: 'Dental Clinic',
  doctorName: 'Dr. Suman Maiti',
  googleRating: '5.0',
  googleRatingDisplay: '5.0/5',
  totalReviews: 49,
  address: '10, Stadium Nagar, Stadium Colony, Mukundapur, Kolkata, West Bengal 700099, India',
  shortAddress: '10, Stadium Nagar, Stadium Colony, Mukundapur, Kolkata, West Bengal 700099',
  neighborhood: 'Mukundapur, Kolkata',
  plusCode: 'FCR3+24 Kolkata, West Bengal',
  phoneDisplay: '089849 22885',
  phoneHref: 'tel:+918984922885',
  whatsappNumber: '918984922885',
  openingTime: '10:30 AM',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=10,+Stadium+Nagar,+Stadium+Colony,+Mukundapur,+Kolkata,+West+Bengal+700099&t=&z=15&ie=UTF8&iwloc=&output=embed',
  mapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Dental+Health+Clinic,+10,+Stadium+Nagar,+Stadium+Colony,+Mukundapur,+Kolkata,+West+Bengal+700099',
  copyright: '© 2026 Dental Health Clinic. All Rights Reserved.',
};

export const CLINIC_IMAGES = {
  hero: '/src/assets/images/hero_dental_clinic_1796605784059.jpg',
  rootCanal: '/src/assets/images/service_root_canal_1796605782986.jpg',
  teethCleaning: '/src/assets/images/service_teeth_cleaning_1796605783782.jpg',
  consultation: '/src/assets/images/service_dental_consultation_1796605784324.jpg',
  smileCare: '/src/assets/images/smile_care_portrait_1796605784439.jpg',
  examRoom: '/src/assets/images/dental_exam_equipment_1796605783949.jpg',
};

export const NAV_LINKS = [
  {label: 'Home', href: '#home'},
  {label: 'About Us', href: '#about'},
  {label: 'Dental Services', href: '#services'},
  {label: 'Why Choose Us', href: '#why-choose'},
  {label: 'Patient Reviews', href: '#reviews'},
  {label: 'FAQs', href: '#faqs'},
  {label: 'Contact', href: '#contact'},
];

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  note: string;
  confirmedInReviews: boolean;
}

export const DENTAL_SERVICES: ServiceItem[] = [
  {
    id: 'root-canal',
    title: 'Root Canal Treatment',
    description:
      'Dental treatment focused on addressing problems inside the tooth while prioritizing gentle care and patient comfort.',
    image: CLINIC_IMAGES.rootCanal,
    imageAlt: 'Gentle dental specialist performing precision root canal care in a modern clinic',
    note: 'Mentioned in Patient Feedback',
    confirmedInReviews: true,
  },
  {
    id: 'teeth-cleaning',
    title: 'Teeth Cleaning & Scaling',
    description:
      'Professional dental cleaning to remove plaque and tartar buildup and help maintain clean, healthy gums and teeth.',
    image: CLINIC_IMAGES.teethCleaning,
    imageAlt: 'Professional ultrasonic teeth cleaning and scaling care at a modern dental clinic',
    note: 'Mentioned in Patient Feedback',
    confirmedInReviews: true,
  },
  {
    id: 'dental-fillings',
    title: 'Dental Fillings',
    description:
      'Careful restoration for cavities and damaged teeth, carried out attentively with post-procedure guidance.',
    image: CLINIC_IMAGES.examRoom,
    imageAlt: 'Clean dental examination and restoration suite prepared for tooth filling care',
    note: 'Mentioned in Patient Feedback',
    confirmedInReviews: true,
  },
  {
    id: 'general-consultation',
    title: 'General Dental Consultation',
    description:
      'Thorough dental examination and clear oral health guidance so you understand your condition and options.',
    image: CLINIC_IMAGES.consultation,
    imageAlt: 'Dentist discussing dental examination findings with a patient in consultation room',
    note: 'Proposed Category · Clinic Confirmation',
    confirmedInReviews: false,
  },
  {
    id: 'preventive-care',
    title: 'Preventive Dental Care',
    description:
      'Routine check-ups and practical guidance aimed at keeping teeth and gums healthy over the long term.',
    image: CLINIC_IMAGES.hero,
    imageAlt: 'Friendly dentist advising a patient on preventive oral hygiene habits',
    note: 'Proposed Category · Clinic Confirmation',
    confirmedInReviews: false,
  },
  {
    id: 'smile-care',
    title: 'Smile Care',
    description:
      'General dental care focused on supporting clean teeth, fresh oral hygiene, and a confident everyday smile.',
    image: CLINIC_IMAGES.smileCare,
    imageAlt: 'Healthy natural smile portrait representing everyday smile care',
    note: 'Proposed Category · Clinic Confirmation',
    confirmedInReviews: false,
  },
];

export const WHY_CHOOSE_FEATURES = [
  {
    number: '01',
    title: 'Patient-Friendly Approach',
    description:
      'Calm, reassuring care designed to put nervous patients at ease from initial check-in through follow-up.',
  },
  {
    number: '02',
    title: 'Comfortable Clinic Environment',
    description:
      'A well-equipped, neat, and welcoming clinical space in Mukundapur tailored for relaxed visits.',
  },
  {
    number: '03',
    title: 'Affordable Dental Care',
    description:
      'Transparent, accessible dental care options praised by patients seeking quality treatment at fair rates.',
  },
  {
    number: '04',
    title: 'Attentive Dental Consultation',
    description:
      'Careful listening, unhurried examinations, and clear post-procedure advice tailored to your concerns.',
  },
  {
    number: '05',
    title: 'Focus on Oral Hygiene',
    description:
      'Emphasis on clean clinical practices and practical daily habits to support lasting dental health.',
  },
  {
    number: '06',
    title: 'Friendly and Supportive Staff',
    description:
      'Courteous team support that guides patients smoothly through scheduling, consultation, and aftercare.',
  },
];

export interface DentalProblemItem {
  id: string;
  kind: 'decay' | 'sensitivity' | 'gums' | 'broken' | 'hygiene' | 'discoloration';
  title: string;
  description: string;
}

export const COMMON_DENTAL_PROBLEMS: DentalProblemItem[] = [
  {
    id: 'decay',
    kind: 'decay',
    title: 'Tooth Decay and Cavities',
    description:
      'Enamel breakdown caused by plaque and sugars can form cavities that benefit from early evaluation and dental fillings.',
  },
  {
    id: 'sensitivity',
    kind: 'sensitivity',
    title: 'Tooth Pain and Sensitivity',
    description:
      'Discomfort when eating hot, cold, or sweet foods may point to worn enamel, cavities, or inner tooth irritation.',
  },
  {
    id: 'gums',
    kind: 'gums',
    title: 'Gum Problems',
    description:
      'Tender, red, or bleeding gums during brushing can signal plaque buildup along the gumline needing professional cleaning.',
  },
  {
    id: 'broken',
    kind: 'broken',
    title: 'Damaged or Broken Teeth',
    description:
      'Chipped, cracked, or worn teeth can affect chewing comfort and benefit from timely dental assessment.',
  },
  {
    id: 'hygiene',
    kind: 'hygiene',
    title: 'Oral Hygiene Problems',
    description:
      'Persistent bad breath or tartar accumulation often improves with routine scaling and guided home care.',
  },
  {
    id: 'discoloration',
    kind: 'discoloration',
    title: 'Tooth Discoloration',
    description:
      'Surface stains from tea, coffee, or everyday habits can be evaluated during routine dental cleaning visits.',
  },
];

export const TREATMENT_STEPS = [
  {
    step: '01',
    title: 'Initial Dental Consultation',
    description: "Understand the patient's dental concerns, discomfort, and care requirements.",
    image: CLINIC_IMAGES.consultation,
    imageAlt: 'Initial consultation between dentist and patient',
  },
  {
    step: '02',
    title: 'Dental Examination',
    description: 'Carefully evaluate the condition of teeth, fillings, and gums in a calm setting.',
    image: CLINIC_IMAGES.examRoom,
    imageAlt: 'Clean dental examination suite for evaluation',
  },
  {
    step: '03',
    title: 'Treatment Planning',
    description: 'Discuss suitable, transparent treatment options based on the dental examination.',
    image: CLINIC_IMAGES.hero,
    imageAlt: 'Dentist explaining personalized treatment plan to patient',
  },
  {
    step: '04',
    title: 'Treatment and Follow-Up',
    description: 'Provide the required dental care along with clear guidance for maintaining oral hygiene.',
    image: CLINIC_IMAGES.smileCare,
    imageAlt: 'Confident patient maintaining healthy oral hygiene after dental visit',
  },
];

export const TREATMENT_CATEGORIES = [
  {
    id: 'preventive',
    title: 'Preventive Dental Care',
    subtitle: 'Routine Check-Ups & Hygiene Guidance',
    description:
      'Proactive check-ups and daily oral hygiene advice aimed at spotting issues early and protecting natural teeth.',
    image: CLINIC_IMAGES.hero,
    imageAlt: 'Preventive dental care consultation',
  },
  {
    id: 'root-canal-cat',
    title: 'Root Canal Treatment',
    subtitle: 'Gentle Inner-Tooth Care',
    description:
      'Patient-centered care focused on addressing deep tooth discomfort while keeping visits calm and reassuring.',
    image: CLINIC_IMAGES.rootCanal,
    imageAlt: 'Root canal dental care',
  },
  {
    id: 'cleaning-cat',
    title: 'Teeth Cleaning',
    subtitle: 'Scaling & Oral Hygiene Support',
    description:
      'Thorough removal of plaque and tartar deposits to help keep gums comfortable and teeth feeling fresh.',
    image: CLINIC_IMAGES.teethCleaning,
    imageAlt: 'Professional teeth cleaning',
  },
  {
    id: 'fillings-cat',
    title: 'Dental Fillings',
    subtitle: 'Cavity & Tooth Restoration',
    description:
      'Attentive restoration of decayed or damaged tooth surfaces with clear post-procedure care advice.',
    image: CLINIC_IMAGES.examRoom,
    imageAlt: 'Dental fillings clinical environment',
  },
  {
    id: 'general-cat',
    title: 'General Dental Care',
    subtitle: 'Comprehensive Everyday Dentistry',
    description:
      'Practical oral health evaluations and supportive care for individuals and families across Mukundapur.',
    image: CLINIC_IMAGES.consultation,
    imageAlt: 'General dental care consultation',
  },
];

export const PATIENT_REVIEWS = [
  {
    id: 'palash-brahma',
    reviewer: 'Palash Brahma',
    rating: 5,
    treatmentTag: 'Root Canal Care',
    text: 'I had a fantastic experience at this clinic. The staff was incredibly friendly and welcoming, and the dentist was very gentle. I was really nervous about getting a root canal, but Dr. Suman Maiti made the experience comfortable.',
  },
  {
    id: 'soumyaditya-kar',
    reviewer: 'Soumyaditya Kar',
    rating: 5,
    treatmentTag: 'Teeth Fillings',
    text: 'I visited this clinic for my teeth fillings. The doctor was attentive and took care that I felt no pain. He advised well post the procedure. I recommend everyone to this place if you want excellent dental services at the cheapest possible rate.',
  },
  {
    id: 'saurabh-pramanik',
    reviewer: 'Dr. Saurabh Pramanik',
    rating: 5,
    treatmentTag: 'Clinic Care',
    text: 'Dr. Suman has a well-equipped and advanced dental facility. He has an expert team of dental surgeons for specialized care. I would recommend him for any sort of dental treatment for all age.',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'What dental services are available at Dental Health Clinic?',
    answer:
      'Patient reviews highlight care including root canal treatment, dental fillings, and general dental consultations, alongside preventive oral hygiene guidance and teeth cleaning. Contact the clinic directly to confirm availability for your specific dental concern.',
  },
  {
    question: 'Is root canal treatment painful?',
    answer:
      'Modern dental techniques and local numbing methods are used to keep patients as comfortable as possible during root canal procedures. Many anxious patients report feeling at ease thanks to gentle handling and attentive care.',
  },
  {
    question: 'Why is regular teeth cleaning important?',
    answer:
      'Regular professional teeth cleaning helps remove hardened plaque and tartar that daily brushing may miss, supporting healthier gums, fresher breath, and early identification of developing cavities.',
  },
  {
    question: 'What should I do if I experience tooth pain?',
    answer:
      'If you notice persistent toothache, swelling, or sharp sensitivity, avoid chewing on the sore side, keep the area clean with gentle warm water rinses, and schedule a dental examination promptly so a dentist can assess the cause.',
  },
  {
    question: 'How can I maintain good oral hygiene?',
    answer:
      'Brush twice daily using a soft-bristled toothbrush and fluoride toothpaste, clean between teeth regularly, limit frequent sugary snacks, and plan periodic dental check-ups for ongoing preventive care.',
  },
  {
    question: 'How can I book a dental appointment?',
    answer:
      'You can request an appointment using the booking form on this page (which prepares your details for WhatsApp), call the clinic directly at 089849 22885, or message on WhatsApp.',
  },
  {
    question: 'Where is Dental Health Clinic located?',
    answer:
      'The clinic is located at 10, Stadium Nagar, Stadium Colony, Mukundapur, Kolkata, West Bengal 700099, India (Google Maps Plus Code: FCR3+24 Kolkata, West Bengal).',
  },
  {
    question: 'How can I contact the clinic?',
    answer:
      'You can reach Dental Health Clinic by calling 089849 22885 or messaging via WhatsApp at +91 89849 22885. Clinic hours open at 10:30 AM.',
  },
];
