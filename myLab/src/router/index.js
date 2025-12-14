import { createRouter, createWebHistory } from 'vue-router'
import mainPage from '@/pages/mainPage/index.vue'

const routes = [
  {
    path: '/',
    name: 'mainPage',
    component: mainPage,
    meta: { title: '主页' }
  },
  {
    path: '/about-site',
    name: 'aboutSite',
    component: () => import('@/pages/aboutSite/index.vue'),
    meta: { title: '关于本网站' }
  },
  {
    path: '/about-me',
    name: 'aboutMe',
    component: () => import('@/pages/aboutMe/index.vue'),
    meta: { title: '关于我个人' }
  },
  {
    path: '/notes',
    name: 'notes',
    component: () => import('@/pages/notes/index.vue'),
    meta: { title: '注意事项' }
  },
  {
    path: '/contact',
    name: 'contact',
    component: () => import('@/pages/contact/index.vue'),
    meta: { title: '联系方式' }
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'notFound',
    component: () => import('@/pages/404/index.vue'),
    meta: { title: '404 - 页面未找到' }
  },
  {
    path: '/group-summary',
    name: 'groupSummary',
    component: () => import('@/pages/groupSummary/index.vue'),
    meta: { title: '群聊总结' }
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

// 路由导航守卫 - 更新页面标题
router.beforeEach((to, from, next) => {
  document.title = to.meta.title || 'MyLab'
  console.log(`🔗 导航到: ${to.name} (${to.path})`)
  next()
})

export default router
