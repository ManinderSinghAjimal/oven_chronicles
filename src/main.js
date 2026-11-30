import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createHead } from '@vueuse/head'
import Router from './router'
import App from './App.vue'
import './styles/tailwind.css'

const app = createApp(App)

app.use(createPinia())
app.use(createHead())
app.use(Router)

app.mount('#app')
