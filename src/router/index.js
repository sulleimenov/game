import { createRouter, createWebHistory } from 'vue-router';
import { useGameStore } from '@/stores/gameStore';

// Импорт компонентов
import Registration from '@/views/Registration.vue';
import Quiz from '@/views/Quiz.vue';
import Shop from '@/views/Shop.vue';
import Dashboard from '@/views/Dashboard.vue';

const routes = [
  { path: '/', component: Registration },
  { path: '/quiz', component: Quiz },
  { path: '/shop', component: Shop },
  { path: '/dashboard', component: Dashboard }, // Главный экран для проектора
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, from, next) => {
  const store = useGameStore();
  const savedId = localStorage.getItem('activeTeamId');
  
  // Если мы идем на защищенную страницу (Quiz, Shop)
  if (to.path !== '/' && to.path !== '/dashboard') {
    // Пропускаем, если команда уже в сторе ИЛИ если в браузере есть сохраненный ID
    if (store.currentTeam || savedId) {
      next();
    } else {
      next('/'); // Только если совсем ничего нет - на регистрацию
    }
  } else {
    next();
  }
});

export default router;