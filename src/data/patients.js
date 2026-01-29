export const patients = [
  {
    id: 'p1',
    firstName: 'Sarah',
    lastName: 'Johnson',
    fullName: 'Sarah Johnson',
    dateOfBirth: '1985-03-15',
    age: 41,
    gender: 'Female',
    bloodType: 'A+',
    email: 'sarah.johnson@email.com',
    phone: '(555) 123-4567',
    address: {
      street: '123 Main Street',
      city: 'Boston',
      state: 'MA',
      zip: '02101'
    },
    emergencyContact: {
      name: 'John Johnson',
      relationship: 'Spouse',
      phone: '(555) 987-6543'
    },
    insurance: {
      provider: 'Blue Cross Blue Shield',
      policyNumber: 'BCBS-123456789',
      groupNumber: 'GRP-456'
    },
    medicalHistory: [
      {
        condition: 'Hypertension',
        diagnosedDate: '2018-06-10',
        status: 'Ongoing'
      },
      {
        condition: 'Type 2 Diabetes',
        diagnosedDate: '2020-11-22',
        status: 'Managed'
      }
    ],
    medications: [
      {
        name: 'Lisinopril',
        dosage: '10mg',
        frequency: 'Once daily',
        prescribedDate: '2018-06-10'
      },
      {
        name: 'Metformin',
        dosage: '500mg',
        frequency: 'Twice daily',
        prescribedDate: '2020-11-22'
      }
    ],
    allergies: ['Penicillin', 'Latex']
  },
  {
    id: 'p2',
    firstName: 'Michael',
    lastName: 'Chen',
    fullName: 'Michael Chen',
    dateOfBirth: '1978-07-22',
    age: 48,
    gender: 'Male',
    bloodType: 'O-',
    email: 'michael.chen@email.com',
    phone: '(555) 234-5678',
    address: {
      street: '456 Oak Avenue',
      city: 'Cambridge',
      state: 'MA',
      zip: '02138'
    },
    emergencyContact: {
      name: 'Lisa Chen',
      relationship: 'Wife',
      phone: '(555) 876-5432'
    },
    insurance: {
      provider: 'Aetna',
      policyNumber: 'AETNA-987654321',
      groupNumber: 'GRP-789'
    },
    medicalHistory: [
      {
        condition: 'Asthma',
        diagnosedDate: '1995-04-12',
        status: 'Managed'
      }
    ],
    medications: [
      {
        name: 'Albuterol Inhaler',
        dosage: '90mcg',
        frequency: 'As needed',
        prescribedDate: '1995-04-12'
      }
    ],
    allergies: ['Sulfa drugs']
  },
  {
    id: 'p3',
    firstName: 'Emma',
    lastName: 'Rodriguez',
    fullName: 'Emma Rodriguez',
    dateOfBirth: '1992-11-08',
    age: 34,
    gender: 'Female',
    bloodType: 'B+',
    email: 'emma.rodriguez@email.com',
    phone: '(555) 345-6789',
    address: {
      street: '789 Elm Street',
      city: 'Somerville',
      state: 'MA',
      zip: '02143'
    },
    emergencyContact: {
      name: 'Carlos Rodriguez',
      relationship: 'Father',
      phone: '(555) 765-4321'
    },
    insurance: {
      provider: 'UnitedHealthcare',
      policyNumber: 'UHC-456789123',
      groupNumber: 'GRP-123'
    },
    medicalHistory: [],
    medications: [],
    allergies: []
  },
  {
    id: 'p4',
    firstName: 'James',
    lastName: 'Williams',
    fullName: 'James Williams',
    dateOfBirth: '1965-02-28',
    age: 61,
    gender: 'Male',
    bloodType: 'AB+',
    email: 'james.williams@email.com',
    phone: '(555) 456-7890',
    address: {
      street: '321 Pine Road',
      city: 'Brookline',
      state: 'MA',
      zip: '02445'
    },
    emergencyContact: {
      name: 'Patricia Williams',
      relationship: 'Wife',
      phone: '(555) 654-3210'
    },
    insurance: {
      provider: 'Medicare',
      policyNumber: 'MED-789123456',
      groupNumber: 'N/A'
    },
    medicalHistory: [
      {
        condition: 'Coronary Artery Disease',
        diagnosedDate: '2019-08-15',
        status: 'Ongoing'
      },
      {
        condition: 'High Cholesterol',
        diagnosedDate: '2015-03-20',
        status: 'Managed'
      }
    ],
    medications: [
      {
        name: 'Atorvastatin',
        dosage: '40mg',
        frequency: 'Once daily',
        prescribedDate: '2015-03-20'
      },
      {
        name: 'Aspirin',
        dosage: '81mg',
        frequency: 'Once daily',
        prescribedDate: '2019-08-15'
      }
    ],
    allergies: []
  },
  {
    id: 'p5',
    firstName: 'Olivia',
    lastName: 'Martinez',
    fullName: 'Olivia Martinez',
    dateOfBirth: '2000-05-12',
    age: 26,
    gender: 'Female',
    bloodType: 'A-',
    email: 'olivia.martinez@email.com',
    phone: '(555) 567-8901',
    address: {
      street: '654 Maple Drive',
      city: 'Newton',
      state: 'MA',
      zip: '02458'
    },
    emergencyContact: {
      name: 'Maria Martinez',
      relationship: 'Mother',
      phone: '(555) 543-2109'
    },
    insurance: {
      provider: 'Cigna',
      policyNumber: 'CIGNA-321654987',
      groupNumber: 'GRP-567'
    },
    medicalHistory: [],
    medications: [],
    allergies: ['Peanuts']
  }
]
