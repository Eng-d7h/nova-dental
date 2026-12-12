# Nova Dental

A concept website for a fictional dental clinic, built around an interactive 3D tooth. Patients watch each treatment happen step by step in 3D, meet the doctors, read patient stories and book a visit in three simple steps.

Built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS 4** and **Three.js**, organised in an **MVC** structure.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

## Architecture (MVC)

```
app/                    Next.js entry: layout, page, global styles, local fonts
models/                 M: types and data, no UI and no logic
  types.ts              Treatment, Doctor, Review, booking and 3D scene types
  treatments.ts         Treatments and their 3D steps
  doctors.ts            Doctors
  reviews.ts            Sample patient reviews
  faq.ts                Questions and answers
  clinic.ts             Clinic details, opening hours, booking options
controllers/            C: state and logic, no markup
  NovaProvider.tsx      Shares controller state with the views and the 3D scene
  useTreatmentController.ts   Treatment and step navigation
  useBookingController.ts     Booking wizard state, actions and validation
  useBookingDays.ts     Bookable days from the visitor's local date
  availability.ts       Pure functions: open days, time slots, taken slots
  useScrolled.ts        Header state on scroll
views/                  V: React components, presentation only
  layout/               Header, Footer
  sections/             Hero, About, Treatments, Doctors, FirstVisit, Stories, Faq, Booking
  booking/              One component per booking step
  three/ToothCanvas.tsx Mounts the 3D scene (loaded in the browser only)
  ui/                   Icons, section heading
lib/three/toothEngine.ts  Three.js scene: tooth model, treatment animations, scroll poses
public/img/             Doctor and reviewer photos
```

Data flows one way: **models** hold the content, **controllers** turn it into state and actions, and **views** render that state and call the actions. The 3D engine reads the current treatment step from the controller through `ToothCanvas`.

## Customising for a real clinic

- Clinic name, address, hours and booking options: `models/clinic.ts`
- Doctors and photos: `models/doctors.ts` and `public/img/`
- Reviews: replace the samples in `models/reviews.ts` with real patient reviews
- Booking is a front-end demo: connect `submit` in `controllers/useBookingController.ts` to the clinic's calendar or an API route

## Notes

- Concept site: the clinic, doctors, address and reviews are samples.
- Doctor and reviewer photos are free stock photos from Freepik.

Designed and built by DEVORA.
