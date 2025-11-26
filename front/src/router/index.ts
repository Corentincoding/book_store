import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '@/pages/HomePage.vue'
import BookPage from '@/pages/BookPage.vue'
import TabulatorPage from '@/pages/TabulatorPage.vue'
import ForecastPage from '@/pages/ForecastPage.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomePage,
    },
    {
      path: '/books',
      name: 'books',
      component: BookPage,
    },
    {
      path:'/tabulator',
      name: 'tabulator',
      component:TabulatorPage,
    },
    {
      path:'/weather',
      name: 'weather',
      component: ForecastPage,
    }
  ],
})

export default router
