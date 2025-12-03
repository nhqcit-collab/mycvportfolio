import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import About from '../views/About.vue'
import Education from '../views/Education.vue'
import Experience from '../views/Experience.vue'
import Projects from '../views/Projects.vue'
import Hobbies from '../views/Hobbies.vue'

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/about', name: 'About', component: About },
  { path: '/education', name: 'Education', component: Education },
  { path: '/experience', name: 'Experience', component: Experience },
  { path: '/projects', name: 'Projects', component: Projects },
  { path: '/hobbies', name: 'Hobbies', component: Hobbies }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router