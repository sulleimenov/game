<template>
  <div class="min-h-screen bg-[#0f172a] text-white p-6 relative overflow-hidden font-sans">
    <div class="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-600/20 blur-[120px] rounded-full"></div>
    <div class="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-600/20 blur-[120px] rounded-full"></div>

    <div class="max-w-4xl mx-auto relative z-10">
      <header class="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
        <div>
          <h1 class="text-5xl font-black tracking-tighter italic text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-500 to-yellow-500 uppercase">
            Магазин
          </h1>
          <p class="text-slate-400 font-bold uppercase tracking-[0.2em] text-xs mt-1">Снарядите вашу команду</p>
        </div>
        
        <div class="bg-slate-800/80 backdrop-blur-xl border-2 border-amber-500/50 px-8 py-4 rounded-[2rem] shadow-[0_0_20px_rgba(245,158,11,0.2)] flex items-center gap-4">
          <div class="text-right">
            <span class="text-slate-400 text-[10px] font-black uppercase tracking-widest block mb-1">Золото команды</span>
            <span class="text-3xl font-black text-amber-400 drop-shadow-[0_0_10px_rgba(251,191,36,0.5)]">
              💰 {{ store.currentTeam?.score || 0 }}
            </span>
          </div>
        </div>
      </header>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div v-for="item in store.shopItems" :key="item.id" 
             class="group relative bg-slate-800/40 backdrop-blur-md border-2 border-slate-700 rounded-[2.5rem] p-6 transition-all duration-300 hover:border-indigo-500/50 hover:bg-slate-800/60 hover:-translate-y-2">
          
          <div class="absolute inset-0 bg-indigo-500/5 opacity-0 group-hover:opacity-100 rounded-[2.5rem] transition-opacity"></div>

          <div class="relative w-full aspect-square bg-slate-900/50 rounded-[2rem] mb-6 flex items-center justify-center border border-slate-700 overflow-hidden">
            <img :src="item.image" :alt="item.name" class="w-32 h-32 object-contain z-10 group-hover:scale-110 transition-transform duration-500" />
            <div class="absolute bottom-0 w-full h-1/2 bg-gradient-to-t from-slate-900 to-transparent opacity-60"></div>
          </div>

          <div class="text-center mb-6">
            <h3 class="text-xl font-black text-white mb-1 uppercase tracking-tight">{{ item.name }}</h3>
            <p class="text-slate-400 text-xs font-medium leading-relaxed px-2">
              {{ item.description || 'Редкий артефакт, повышающий статус вашей команды' }}
            </p>
          </div>

          <button @click="handlePurchase(item)"
                  :disabled="isAlreadyBought(item.id) || (store.currentTeam?.score < item.price)"
                  class="w-full relative overflow-hidden group/btn py-4 rounded-2xl font-black uppercase tracking-wider transition-all active:scale-95 disabled:grayscale disabled:opacity-50 disabled:active:scale-100"
                  :class="isAlreadyBought(item.id) ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' : 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-lg shadow-indigo-500/20'">
            
            <span v-if="isAlreadyBought(item.id)" class="flex items-center justify-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
              </svg>
              Экипировано
            </span>
            <span v-else class="flex flex-col items-center">
              <span class="text-[10px] opacity-70 leading-none mb-1">Купить предмет</span>
              <span>{{ item.price }} <span class="text-xs">💰</span></span>
            </span>
          </button>
        </div>
      </div>
      
      <footer class="mt-16 text-center">
        <router-link to="/dashboard" class="text-slate-500 hover:text-indigo-400 font-bold uppercase tracking-[0.3em] text-[10px] transition-colors">
          ← Вернуться в главное меню
        </router-link>
      </footer>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue';
import { useGameStore } from '@/stores/gameStore';

const store = useGameStore();

// 1. Проверяем, есть ли ID предмета в списке купленных (equipped_items)
const isAlreadyBought = (itemId) => {
  // Добавляем проверку на существование массива, чтобы не было ошибок
  return store.currentTeam?.equipped_items?.includes(itemId) || false;
};

// 2. Логика покупки
const handlePurchase = async (item) => {
  // Жесткое условие: денег хватает И предмета еще НЕТ в инвентаре
  if (store.currentTeam?.score >= item.price && !isAlreadyBought(item.id)) {
    try {
      // Вызываем экшен в сторе
      await store.buyItem(item);
    } catch (error) {
      console.error("Ошибка при транзакции:", error);
      alert("Магическая неудача! Не удалось совершить покупку.");
    }
  }
};

onMounted(async () => {
  if (!store.allData) {
    await store.fetchAllData();
  }
});
</script>

<style scoped>
/* Дополнительная анимация для иконок */
@keyframes float {
  0% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
  100% { transform: translateY(0px); }
}

.group:hover img {
  animation: float 3s ease-in-out infinite;
}
</style>