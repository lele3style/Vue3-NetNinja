import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import AboutView from '../views/AboutView.vue'
import Jobs from '../views/Jobs/Jobs.vue'
import JobsDetail from '../views/Jobs/JobsDetail.vue'

const routes = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/about', name: 'about', component: AboutView },
  { path: '/jobs', name: 'jobs', component: Jobs },
  { path: '/jobs/:id', name: 'jobdetail', component: JobsDetail, props: true },
  { path: '/all-jobs', redirect: '/jobs'}
]

export default createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})
