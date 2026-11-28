import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '../views/LoginView.vue'
import CatalogoView from '../views/CatalogoView.vue'

const routes = [
  {
    path: '/login',
    component: LoginView
  },
  {
    path: '/',
    component: CatalogoView,
    meta: { precisaLogin: true }
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const logado = localStorage.getItem('usuarioLogado')

  if (to.meta.precisaLogin && !logado) {
    next('/login')
  } else if (to.path === '/login' && logado) {
    next('/')
  } else {
    next()
  }
})

export default router