import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomePage.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/about',
      name: 'about',

      component: () => import('../views/AboutUs.vue'),
    },
    {
      path: '/Programs',
      name: 'Programs',

      component: () => import('../views/ProgramsPage.vue'),
    },
    {
      path: '/News',
      name: 'News',

      component: () => import('../views/NewsPage.vue'),
    },
    {
      path: '/contact',
      name: 'contact',

      component: () => import('../views/contactPage.vue'),
    },
  ],
})

router.afterEach((to) => {
  const pageTitles: Record<string, string> = {
    home: 'راديو الشبابية | صوت الشباب الليبي',
    about: 'عن راديو الشبابية',
    Programs: 'برامجنا | راديو الشبابية',
    News: 'آخر الأخبار | راديو الشبابية',
    contact: 'تواصل معنا | راديو الشبابية',
  }
  document.title = pageTitles[String(to.name)] || 'راديو الشبابية'
  let description = document.querySelector<HTMLMetaElement>('meta[name="description"]')
  if (!description) {
    description = document.createElement('meta')
    description.name = 'description'
    document.head.appendChild(description)
  }
  description.content = 'راديو الشبابية، منصة إعلامية شبابية ليبية تقدم الأخبار والبرامج والمحتوى الهادف.'
})

export default router
