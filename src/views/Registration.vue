<template>
  <div class="min-h-screen bg-[#0f172a] flex items-center justify-center p-4">
    <div class="absolute inset-0 overflow-hidden">
      <div class="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-blue-500/20 blur-[120px] rounded-full"></div>
      <div class="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-cyan-500/20 blur-[120px] rounded-full"></div>
    </div>

    <div class="relative w-full max-w-md bg-slate-800/50 backdrop-blur-xl border-2 border-slate-700 p-8 rounded-[2.5rem] shadow-2xl">
      <div class="text-center mb-8">
        <h1 class="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 uppercase tracking-tight">
          Регистрация
        </h1>
        <p class="text-slate-400 mt-2 font-medium">Введите название вашей команды</p>
      </div>

      <div class="space-y-6">
        <div>
          <input 
            v-model="teamName" 
            type="text" 
            placeholder="Название команды..."
            @keyup.enter="start"
            class="w-full bg-slate-900 border-2 border-slate-700 rounded-2xl px-6 py-4 text-white placeholder:text-slate-500 focus:border-cyan-500 focus:outline-none transition-all font-bold text-lg"
          />
        </div>

        <button 
          @click="start"
          :disabled="loading"
          class="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-black py-4 rounded-2xl shadow-lg shadow-cyan-500/20 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-wider"
        >
          {{ loading ? 'Загрузка...' : 'Начать битву' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useGameStore } from '@/stores/gameStore'; // Проверь правильность пути
import { useRouter } from 'vue-router';

const store = useGameStore();
const router = useRouter();

const teamName = ref('');
const loading = ref(false);

const start = async () => {
  // Валидация
  if (!teamName.value.trim()) {
    alert('Пожалуйста, введите название команды!');
    return;
  }

  loading.value = true;

  try {
    // 1. Вызываем только registerTeam. 
    // Внутри стора он сам сделает fetchAllData и PUT.
    await store.registerTeam(teamName.value);

    // 2. После успешной регистрации переходим на страницу викторины
    // Путь должен совпадать с тем, что у тебя в router/index.js
    router.push('/quiz'); 
		
    
  } catch (error) {
    console.error("Ошибка при регистрации:", error);
    alert("Ошибка соединения с сервером. Попробуйте еще раз.");
  } finally {
    loading.value = false;
  }
};
</script>

<style scoped>
/* Плавное появление контента */
.registration-page {
  animation: fadeIn 0.8s ease-out;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>