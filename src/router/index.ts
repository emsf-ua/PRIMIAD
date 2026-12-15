import { createRouter, createWebHistory } from '@ionic/vue-router';
import type { RouteRecordRaw } from 'vue-router';

import HomePage from '../views/HomePage.vue';

const routes: RouteRecordRaw[] = [
  { path: '/', redirect: '/home' },
  { path: '/home', name: 'Home', component: HomePage },
  { path: '/agarre', name: 'Agarre', component: () => import('../views/AgarrePage.vue') },
  { path: '/comiendo', name: 'Comiendo', component: () => import('../views/ComiendoPage.vue') },
  { path: '/alta', name: 'Alta', component: () => import('../views/AltaPage.vue') },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

export default router;
