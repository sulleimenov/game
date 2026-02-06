import { defineStore } from 'pinia'
import axios from 'axios'

const BASE_URL = 'https://6822ee1fb342dce8004fe766.mockapi.io/api/v1/game'

export const useGameStore = defineStore('game', {
  state: () => ({
    allData: null,
    currentTeam: null,
  }),

  getters: {
    // Получаем данные из первого объекта массива MockAPI
    questions: (state) => state.allData?.[0]?.questions || [],
    shopItems: (state) => state.allData?.[0]?.shopItems || [],
    teams: (state) => state.allData?.[0]?.teams || [],
  },

  actions: {
    // 1. Загрузка всех данных с сервера
    async fetchAllData() {
      try {
        const { data } = await axios.get(BASE_URL)
        this.allData = data
        
        // После того как данные загружены, пытаемся восстановить сессию
        this.loadSession()
      } catch (err) {
        console.error('Ошибка загрузки данных:', err)
      }
    },

    // 2. Регистрация новой команды
    async registerTeam(name) {
      await this.fetchAllData()
      const mainObject = this.allData?.[0]

      if (!mainObject) {
        console.error("Критическая ошибка: База данных на сервере пуста или недоступна");
        return;
      }

      const newTeam = {
        id: Date.now().toString(), // Тот самый ID: 1770365592095...
        name,
        score: 0,
        equipped_items: [],
      }

      if (!mainObject.teams) mainObject.teams = []
      mainObject.teams.push(newTeam)

      this.currentTeam = newTeam

      // СОХРАНЯЕМ ID В БРАУЗЕР, чтобы не терять при перезагрузке
      localStorage.setItem('activeTeamId', newTeam.id)

      try {
        await axios.put(`${BASE_URL}/1`, mainObject)
        console.log("Команда зарегистрирована и ID сохранен в LocalStorage")
      } catch (err) {
        console.error('Ошибка регистрации на сервере:', err)
        throw err
      }
    },

    // 3. Восстановление сессии после перезагрузки (F5)
    loadSession() {
      const savedId = localStorage.getItem('activeTeamId')
      
      // Если в браузере есть ID и данные с сервера уже пришли
      if (savedId && this.allData) {
        const foundTeam = this.allData[0]?.teams?.find(t => t.id === savedId)
        
        if (foundTeam) {
          this.currentTeam = foundTeam
          console.log("Сессия успешно восстановлена для команды:", foundTeam.name)
        }
      }
    },

    // 4. Обновление данных текущей команды на сервере
    async updateCurrentTeamOnServer() {
      if (!this.allData || !this.currentTeam) return

      const mainObject = this.allData[0]
      const idx = mainObject.teams.findIndex(
        (t) => t.id === this.currentTeam.id,
      )

      if (idx !== -1) {
        mainObject.teams[idx] = this.currentTeam
        try {
          await axios.put(`${BASE_URL}/1`, mainObject)
        } catch (err) {
          console.error("Ошибка синхронизации с сервером:", err)
        }
      }
    },

    // 5. Покупка предмета (только 1 раз)
    async buyItem(item) {
      if (!this.currentTeam) return;

      const alreadyOwned = this.currentTeam.equipped_items?.includes(item.id);
      
      if (this.currentTeam.score >= item.price && !alreadyOwned) {
        this.currentTeam.score -= item.price;
        
        if (!this.currentTeam.equipped_items) {
          this.currentTeam.equipped_items = [];
        }
        this.currentTeam.equipped_items.push(item.id);
        
        // Синхронизируем с сервером
        await this.updateCurrentTeamOnServer();
      }
    }
  },
})