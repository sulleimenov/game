// main.js
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router' // Твой файл роутера
import './assets/style.css' // Tailwind

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')