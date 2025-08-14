import { createApp } from 'vue'
import './styles/index.scss'
import router from './router/index'
import App from './App.vue'
import pinia from './store/index'

const app = createApp(App)
app.use(pinia).use(router).mount('#app')
