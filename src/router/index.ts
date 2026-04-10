import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/login',
    },
    {
      path: '/login',
      name: 'Login',
      component: () => import('@/views/loginView.vue'),
    },
    {
      path: '/',
      name: 'LayoutIndex',
      component: () => import('@/layout/LayoutIndex.vue'),
      children: [
        {
          path: 'index',
          name: 'Index',
          component: () => import('@/views/index/ViewsIndex.vue'),
        },
        {
          path: 'setting',
          name: 'Setting',
          component: () => import('@/views/setting/settingIndex.vue'),
        },
        {
          path: 'order',
          name: 'Order',
          component: () => import('@/views/order/orderIndex.vue'),
        },
      ]

    },
  ],
})

export default router
