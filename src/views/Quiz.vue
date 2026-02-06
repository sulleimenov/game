<template>
  <div class="min-h-screen bg-[#0f172a] p-4 flex flex-col items-center justify-center text-white">
    <div class="w-full max-w-2xl flex justify-between items-center mb-8 bg-slate-800/50 backdrop-blur-md p-6 rounded-[2rem] border-2 border-slate-700 shadow-xl">
      <div class="flex flex-col">
        <span class="text-slate-400 text-xs uppercase font-black tracking-widest mb-1">Вопрос</span>
        <span class="text-2xl font-black text-cyan-400">{{ currentIdx + 1 }} <span class="text-slate-600">/</span> {{ questions.length }}</span>
      </div>
      
      <div class="text-right">
        <span class="text-slate-400 text-xs uppercase font-black tracking-widest mb-1">Ваш счет</span>
        <div class="text-2xl font-black text-yellow-400 flex items-center gap-2">
          💰 {{ currentTeamScore }}
        </div>
      </div>
    </div>

    <div v-if="currentQuestion" class="w-full max-w-2xl bg-slate-800 rounded-[3rem] p-10 shadow-2xl border-b-[10px] border-indigo-500/30 relative overflow-hidden">
      <div class="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 blur-3xl rounded-full -mr-16 -mt-16"></div>

      <h2 class="text-3xl font-black mb-10 text-center leading-tight">
        {{ currentQuestion.text }}
      </h2>
      
      <div class="grid grid-cols-1 gap-4">
        <button 
          v-for="(opt, idx) in currentQuestion.options" 
          :key="idx"
          @click="selectAnswer(idx)"
          class="group relative w-full p-5 text-left rounded-2xl border-2 border-slate-700 hover:border-cyan-500 hover:bg-slate-700/50 active:scale-[0.98] transition-all duration-200 overflow-hidden"
        >
          <div class="flex items-center gap-4 relative z-10">
            <span class="flex-shrink-0 w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center font-black text-indigo-400 group-hover:bg-cyan-500 group-hover:text-white transition-colors">
              {{ String.fromCharCode(65 + idx) }}
            </span>
            <span class="text-lg font-bold text-slate-200 group-hover:text-white">{{ opt }}</span>
          </div>
        </button>
      </div>
    </div>

    <div v-else class="text-center animate-pulse text-slate-500">
      Загрузка вопросов...
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useGameStore } from '@/stores/gameStore';

const store = useGameStore();
const router = useRouter();
const currentIdx = ref(0);

// Получаем вопросы из геттера стора
const questions = computed(() => store.questions || []);
const currentQuestion = computed(() => questions.value[currentIdx.value]);

// Отображаем текущие очки команды из стора
const currentTeamScore = computed(() => store.currentTeam?.score || 0);

const selectAnswer = async (idx) => {
  if (!currentQuestion.value) return;

  // 1. Проверяем ответ
  if (idx === currentQuestion.value.correct) {
    // Начисляем награду (берем из вопроса или 100 по умолчанию)
    const reward = currentQuestion.value.reward || 100;
    store.currentTeam.score += reward;
  }

  // 2. Логика переключения
  if (currentIdx.value < questions.value.length - 1) {
    currentIdx.value++;
  } else {
    // Конец викторины — сохраняем всё на сервер
    try {
      await store.updateCurrentTeamOnServer();
      router.push('/shop');
    } catch (e) {
      console.error("Ошибка сохранения результата:", e);
      alert("Не удалось сохранить результат, но идем в магазин!");
      router.push('/shop');
    }
  }
};

// Если зашли на страницу напрямую, подгружаем данные
onMounted(async () => {
  if (!store.allData) {
    await store.fetchAllData();
  }
});
</script>

<style scoped>
/* Плавный переход между вопросами */
.v-enter-active, .v-leave-active {
  transition: opacity 0.3s ease;
}
.v-enter-from, .v-leave-to {
  opacity: 0;
}
</style>