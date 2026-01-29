# Healthcare Appointment Management UI

A modern, enterprise-grade healthcare appointment management system built with Vue 3, Tailwind CSS, and a clean, accessible interface design.

## 📋 Overview

This is a **UI/UX demonstration project** showcasing a comprehensive healthcare appointment management system. It uses **mock data only** - no real patient, provider, or clinical information is included.

### Key Features

- **📅 Appointment Calendar** - Day, week, and month views with interactive scheduling
- **👤 Patient Profiles** - Complete patient information management
- **👨‍⚕️ Doctor Availability** - Schedule and availability management for healthcare providers
- **🔔 Notifications Center** - System alerts and appointment reminders

## 🎨 Design System

- **Font**: Raleway (Google Fonts)
- **Color Palette**: Blue-gray/Slate with muted status colors
- **UI Style**: Minimal, grid-based, enterprise system aesthetic
- **Accessibility**: WCAG AA compliant with keyboard navigation support

## 🚀 Getting Started

### Prerequisites

- Node.js v20.17.0 or higher
- npm 10.8.2 or higher

### Installation

1. Clone the repository:
```bash
git clone https://github.com/UNES97/healthcare-mng.git
cd healthcare-mng
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser to the URL shown (typically `http://localhost:5173` or `http://localhost:5174`)

### Build for Production

```bash
npm run build
```

The production build will be output to the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## 📱 Application Structure

### Main Screens

1. **Calendar View** (`/calendar`)
   - Monthly, weekly, and daily calendar views
   - Interactive appointment cards
   - Status indicators (confirmed, pending, cancelled, completed)

2. **Patient Profile** (`/patients/:id`)
   - Patient demographics and contact information
   - Medical history and current medications
   - Known allergies (prominently displayed)
   - Appointment history
   - Emergency contact and insurance information

3. **Doctor Availability** (`/doctors`)
   - Doctor profiles with specialties
   - Weekly availability schedules
   - Blocked dates and vacation tracking
   - Appointment duration settings

4. **Notifications Center** (`/notifications`)
   - System notifications and alerts
   - Filterable by type, priority, and read status
   - Quick actions and navigation to related items

### Technology Stack

- **Framework**: Vue 3 with Composition API
- **Build Tool**: Vite
- **Styling**: Tailwind CSS v3
- **Routing**: Vue Router 4
- **Icons**: Heroicons
- **Date Handling**: date-fns
- **Utilities**: @vueuse/core

## 🗂️ Project Structure

```
src/
├── assets/
│   └── styles/
│       └── main.css          # Tailwind configuration & custom styles
├── components/
│   ├── common/               # Reusable base components
│   ├── calendar/             # Calendar-specific components
│   ├── patient/              # Patient profile components
│   ├── doctor/               # Doctor availability components
│   └── notifications/        # Notification components
├── composables/              # Vue composables
│   └── useCalendar.js        # Calendar logic
├── data/                     # Mock data
│   ├── appointments.js
│   ├── patients.js
│   ├── doctors.js
│   └── notifications.js
├── layouts/                  # Layout components
│   ├── MainLayout.vue
│   ├── AppHeader.vue
│   └── AppSidebar.vue
├── router/
│   └── index.js              # Route definitions
├── views/                    # Main screen components
│   ├── CalendarView.vue
│   ├── PatientProfileView.vue
│   ├── DoctorAvailabilityView.vue
│   └── NotificationsView.vue
├── App.vue
└── main.js
```

## 🎯 Features in Detail

### Base Components

All base components are built with accessibility in mind:

- **BaseButton** - Variants: primary, secondary, danger; with loading states
- **BaseCard** - Flexible card container with header/footer slots
- **BaseInput** - Form input with validation states and ARIA labels
- **BaseModal** - Accessible modal dialog with keyboard support
- **BaseBadge** - Status badges with semantic colors
- **BaseAvatar** - Avatar component with initials fallback

### Calendar Features

- **Multiple Views**: Switch between day, week, and month perspectives
- **Navigation**: Previous/next period navigation with "Today" shortcut
- **Appointment Cards**: Color-coded by status with patient and doctor information
- **Time Slots**: Hourly breakdown in day and week views
- **Click to View**: Click appointments to navigate to patient profiles

### Accessibility Features

- Full keyboard navigation support
- ARIA labels and roles throughout
- Focus indicators on all interactive elements
- WCAG AA color contrast compliance
- Screen reader friendly

## 🎨 Customization

### Color Scheme

Edit `tailwind.config.js` to customize the color palette:

```javascript
colors: {
  primary: { /* Your primary colors */ },
  success: { /* Success state colors */ },
  danger: { /* Error state colors */ },
  warning: { /* Warning state colors */ }
}
```

### Mock Data

Edit files in `src/data/` to customize the mock data:

- `appointments.js` - Appointment records
- `patients.js` - Patient profiles
- `doctors.js` - Doctor profiles and availability
- `notifications.js` - System notifications

## 📄 License

This project is for demonstration purposes only.

## 👨‍💻 Development

Built with Vue 3, Vite, and Tailwind CSS. Uses modern JavaScript and follows Vue.js best practices.

For questions or issues, please create an issue on GitHub.
