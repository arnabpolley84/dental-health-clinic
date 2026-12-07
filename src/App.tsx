/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useState} from 'react';
import {Navbar} from './components/Navbar';
import {HeroSection} from './components/HeroSection';
import {ServicesAndWhySection} from './components/ServicesAndWhySection';
import {ProblemsAndJourneySection} from './components/ProblemsAndJourneySection';
import {SmileAndCategoriesSection} from './components/SmileAndCategoriesSection';
import {AppointmentSection} from './components/AppointmentSection';
import {ReviewsContactFaqFooter} from './components/ReviewsContactFaqFooter';

export default function App() {
  const [selectedConcern, setSelectedConcern] = useState<string>('');

  const scrollToAppointment = (concern?: string) => {
    if (concern) {
      setSelectedConcern(concern);
    }
    const el = document.getElementById('appointment');
    if (el) {
      el.scrollIntoView({behavior: 'smooth'});
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar onBookAppointment={() => scrollToAppointment()} />

      <main className="flex-1">
        <HeroSection onBookAppointment={() => scrollToAppointment()} />

        <ServicesAndWhySection
          onSelectService={(serviceTitle) =>
            scrollToAppointment(`Appointment inquiry for ${serviceTitle}`)
          }
        />

        <ProblemsAndJourneySection
          onBookAppointment={(concern) => scrollToAppointment(concern)}
        />

        <SmileAndCategoriesSection
          onSelectCategory={(categoryTitle) =>
            scrollToAppointment(`Consultation inquiry for ${categoryTitle}`)
          }
        />

        <AppointmentSection preselectedConcern={selectedConcern} />

        <ReviewsContactFaqFooter onBookAppointment={() => scrollToAppointment()} />
      </main>
    </div>
  );
}
