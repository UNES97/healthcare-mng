import { createRouter, createWebHistory } from 'vue-router'
import CalendarView from '../views/CalendarView.vue'
import PatientsListView from '../views/PatientsListView.vue'
import PatientProfileView from '../views/PatientProfileView.vue'
import DoctorAvailabilityView from '../views/DoctorAvailabilityView.vue'
import NotificationsView from '../views/NotificationsView.vue'

const routes = [
  {
    path: '/',
    redirect: '/calendar'
  },
  {
    path: '/calendar',
    name: 'Calendar',
    component: CalendarView,
    meta: { title: 'Appointment Calendar' }
  },
  {
    path: '/patients',
    name: 'PatientsList',
    component: PatientsListView,
    meta: { title: 'Patients' }
  },
  {
    path: '/patients/:id',
    name: 'PatientProfile',
    component: PatientProfileView,
    meta: { title: 'Patient Profile' }
  },
  {
    path: '/doctors',
    name: 'DoctorAvailability',
    component: DoctorAvailabilityView,
    meta: { title: 'Doctor Availability' }
  },
  {
    path: '/notifications',
    name: 'Notifications',
    component: NotificationsView,
    meta: { title: 'Notifications' }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// Update document title on route change
router.beforeEach((to, from, next) => {
  document.title = to.meta.title ? `${to.meta.title} - Healthcare Management` : 'Healthcare Management'
  next()
})

export default router
