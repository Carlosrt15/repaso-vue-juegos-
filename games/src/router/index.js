import { createRouter, createWebHistory } from 'vue-router'

import RankingView from '../views/RankingView.vue'
import AltaJuegoView from '../views/AltaJuegoView.vue'
import NuevaValoracionView from '../views/NuevaValoracionView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {path: '/', name: 'Ranking', component: RankingView},
    { path: '/alta-juego', name: 'AltaJuego', component: AltaJuegoView },
    { path: '/nueva-valoracion', name: 'NuevaValoracion', component: NuevaValoracionView }
  ]
})

export default router
