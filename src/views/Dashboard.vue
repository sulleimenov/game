<template>
  <div class="min-h-screen bg-[#020617] text-white p-8 font-sans relative overflow-hidden">
    <div class="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
      <div class="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-cyan-500/10 blur-[120px] rounded-full"></div>
      <div class="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-blue-600/10 blur-[120px] rounded-full"></div>
    </div>

    <header class="text-center mb-16 relative">
      <h1 class="text-7xl font-black italic tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-cyan-400 to-blue-600 drop-shadow-[0_5px_15px_rgba(6,182,212,0.4)] uppercase">
        Leaderboard
      </h1>
      <div class="flex items-center justify-center gap-4 mt-2">
        <div class="h-[2px] w-12 bg-gradient-to-r from-transparent to-cyan-500"></div>
        <p class="text-cyan-500/80 font-black tracking-[0.5em] uppercase text-xs">Season 1</p>
        <div class="h-[2px] w-12 bg-gradient-to-l from-transparent to-cyan-500"></div>
      </div>
    </header>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10 max-w-[1700px] mx-auto relative z-10">
      <div
        v-for="(team) in sortedTeams"
        :key="team.id"
        class="relative group"
      >
        <div class="relative bg-slate-900/80 backdrop-blur-xl border-2 border-slate-800 rounded-[3rem] p-1 overflow-hidden transition-all duration-500 group-hover:border-cyan-500/50 group-hover:shadow-[0_0_40px_rgba(6,182,212,0.15)]">
          
          <div class="relative w-full aspect-[4/5] bg-gradient-to-b from-slate-800/50 to-slate-950 rounded-t-[2.8rem] overflow-hidden flex items-center justify-center">
            
            <div class="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
            
            <div class="absolute bottom-10 w-32 h-8 bg-cyan-500/30 blur-2xl rounded-full"></div>

           <div class="relative w-full h-full p-8 flex items-center justify-center">
							<img v-if="!team.equipped_items"
								src="/base-character.png" 
								class="h-full w-full object-contain z-10 animate-float" 
							/>

							<img v-else
								:src="`/${team.equipped_items[0]}.png`" 
								class="absolute inset-0 w-full h-full object-contain p-8 z-20 animate-float-delayed"
							/>
						</div>
          </div>

          <div class="p-6 bg-slate-900 rounded-b-[2.8rem] border-t border-slate-800">
            <h2 class="text-2xl font-black text-center mb-4 truncate text-white uppercase italic tracking-tight group-hover:text-cyan-400 transition-colors">
              {{ team.name }}
            </h2>

            <div class="relative overflow-hidden bg-slate-800/50 rounded-2xl p-3 border border-slate-700/50 flex items-center justify-center gap-3">
              <span class="text-yellow-400 text-2xl drop-shadow-md">💰</span>
              <span class="text-2xl font-black tabular-nums bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                {{ team.score.toLocaleString() }}
              </span>
            </div>
          </div>
        </div>

        <div class="absolute -inset-2 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-[3.2rem] blur-xl opacity-0 group-hover:opacity-10 transition duration-700"></div>
      </div>
    </div>

    <div v-if="teams.length === 0" class="flex flex-col items-center justify-center mt-32 text-slate-600">
      <div class="w-20 h-20 border-4 border-slate-800 border-t-cyan-500 rounded-full animate-spin mb-6"></div>
      <p class="font-black uppercase tracking-[0.4em] animate-pulse">Ожидание регистрации команд...</p>
    </div>
  </div>
</template>

<script setup>
import { onMounted, onUnmounted, computed } from 'vue'
import { useGameStore } from '@/stores/gameStore'

const store = useGameStore()

// Логика получения данных
const teams = computed(() => {
  const data = Array.isArray(store.allData) ? store.allData[0] : store.allData
  return data?.teams || []
})

// Сортировка по очкам (топ команд)
const sortedTeams = computed(() => {
  return [...teams.value].sort((a, b) => b.score - a.score)
})

let interval = null

const updateData = async () => {
  await store.fetchAllData()
}

onMounted(() => {
  updateData()
  interval = setInterval(updateData, 2000)
})

onUnmounted(() => {
  if (interval) clearInterval(interval)
})
</script>

<style scoped>
@keyframes float {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-10px) rotate(1deg); }
}

@keyframes float-delayed {
  0%, 100% { transform: translateY(0) scale(1); }
  50% { transform: translateY(-12px) scale(1.05); }
}

.animate-float {
  animation: float 4s ease-in-out infinite;
}

.animate-float-delayed {
  animation: float-delayed 4s ease-in-out infinite -1s;
}

/* Стилизация скроллбара */
::-webkit-scrollbar { width: 6px; }
::-webkit-scrollbar-track { background: #020617; }
::-webkit-scrollbar-thumb { background: #1e293b; border-radius: 10px; }
::-webkit-scrollbar-thumb:hover { background: #0891b2; }
</style>