export const doctors = [
  {
    id: 'd1',
    firstName: 'Emily',
    lastName: 'Chen',
    fullName: 'Dr. Emily Chen',
    specialty: 'Cardiology',
    email: 'e.chen@hospital.com',
    phone: '(555) 234-5678',
    availability: [
      {
        dayOfWeek: 1, // Monday
        slots: [
          { startTime: '09:00', endTime: '12:00', available: true },
          { startTime: '14:00', endTime: '17:00', available: true }
        ]
      },
      {
        dayOfWeek: 3, // Wednesday
        slots: [
          { startTime: '09:00', endTime: '12:00', available: true },
          { startTime: '14:00', endTime: '17:00', available: true }
        ]
      },
      {
        dayOfWeek: 5, // Friday
        slots: [
          { startTime: '09:00', endTime: '13:00', available: true }
        ]
      }
    ],
    blockedDates: ['2026-02-20', '2026-02-21'],
    appointmentDuration: 30
  },
  {
    id: 'd2',
    firstName: 'Robert',
    lastName: 'Thompson',
    fullName: 'Dr. Robert Thompson',
    specialty: 'Family Medicine',
    email: 'r.thompson@hospital.com',
    phone: '(555) 345-6789',
    availability: [
      {
        dayOfWeek: 1, // Monday
        slots: [
          { startTime: '08:00', endTime: '12:00', available: true },
          { startTime: '13:00', endTime: '17:00', available: true }
        ]
      },
      {
        dayOfWeek: 2, // Tuesday
        slots: [
          { startTime: '08:00', endTime: '12:00', available: true },
          { startTime: '13:00', endTime: '17:00', available: true }
        ]
      },
      {
        dayOfWeek: 4, // Thursday
        slots: [
          { startTime: '08:00', endTime: '12:00', available: true },
          { startTime: '13:00', endTime: '17:00', available: true }
        ]
      },
      {
        dayOfWeek: 5, // Friday
        slots: [
          { startTime: '08:00', endTime: '12:00', available: true }
        ]
      }
    ],
    blockedDates: [],
    appointmentDuration: 20
  },
  {
    id: 'd3',
    firstName: 'Maria',
    lastName: 'Garcia',
    fullName: 'Dr. Maria Garcia',
    specialty: 'Pediatrics',
    email: 'm.garcia@hospital.com',
    phone: '(555) 456-7890',
    availability: [
      {
        dayOfWeek: 2, // Tuesday
        slots: [
          { startTime: '09:00', endTime: '12:00', available: true },
          { startTime: '14:00', endTime: '18:00', available: true }
        ]
      },
      {
        dayOfWeek: 3, // Wednesday
        slots: [
          { startTime: '09:00', endTime: '12:00', available: true },
          { startTime: '14:00', endTime: '18:00', available: true }
        ]
      },
      {
        dayOfWeek: 4, // Thursday
        slots: [
          { startTime: '09:00', endTime: '12:00', available: true },
          { startTime: '14:00', endTime: '18:00', available: true }
        ]
      }
    ],
    blockedDates: ['2026-03-05', '2026-03-06', '2026-03-07'],
    appointmentDuration: 25
  },
  {
    id: 'd4',
    firstName: 'David',
    lastName: 'Park',
    fullName: 'Dr. David Park',
    specialty: 'Orthopedics',
    email: 'd.park@hospital.com',
    phone: '(555) 567-8901',
    availability: [
      {
        dayOfWeek: 1, // Monday
        slots: [
          { startTime: '10:00', endTime: '13:00', available: true },
          { startTime: '15:00', endTime: '18:00', available: true }
        ]
      },
      {
        dayOfWeek: 3, // Wednesday
        slots: [
          { startTime: '10:00', endTime: '13:00', available: true },
          { startTime: '15:00', endTime: '18:00', available: true }
        ]
      },
      {
        dayOfWeek: 5, // Friday
        slots: [
          { startTime: '10:00', endTime: '14:00', available: true }
        ]
      }
    ],
    blockedDates: [],
    appointmentDuration: 45
  },
  {
    id: 'd5',
    firstName: 'Jennifer',
    lastName: 'Lee',
    fullName: 'Dr. Jennifer Lee',
    specialty: 'Dermatology',
    email: 'j.lee@hospital.com',
    phone: '(555) 678-9012',
    availability: [
      {
        dayOfWeek: 2, // Tuesday
        slots: [
          { startTime: '08:30', endTime: '12:30', available: true },
          { startTime: '13:30', endTime: '16:30', available: true }
        ]
      },
      {
        dayOfWeek: 4, // Thursday
        slots: [
          { startTime: '08:30', endTime: '12:30', available: true },
          { startTime: '13:30', endTime: '16:30', available: true }
        ]
      }
    ],
    blockedDates: ['2026-02-27'],
    appointmentDuration: 30
  }
]
