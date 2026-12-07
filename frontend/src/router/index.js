import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import CatalogoView from '../views/CatalogoView.vue'
import LoginView from '../views/LoginView.vue'
import RegisterView from '../views/RegisterView.vue'
import PanelSolicitudesView from '../views/PanelSolicitudesView.vue'
import RegistroRefugioView from '../views/RegistroRefugioView.vue'
import PublicarMascotaView from '../views/PublicarMascotaView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/catalogo',
      name: 'catalogo',
      component: CatalogoView
    },
    {
  path: '/login',
  name: 'login',
  component: LoginView
},
{
  path: '/registro',
  name: 'registro',
  component: RegisterView
},
{
  path: '/mis-solicitudes',
  name: 'mis-solicitudes',
  component: PanelSolicitudesView
},
{
  path: '/registro-refugio',
  name: 'registro-refugio',
  component: RegistroRefugioView
},
{
  path: '/dashboard/publicar',
  name: 'publicar-mascota',
  component: PublicarMascotaView
}
  ]
})

export default router