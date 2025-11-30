import { createApp } from 'vue'
import { createPinia } from 'pinia'
import ElementPlus from 'element-plus'

import App from './App.vue'
import router from '@/router'
import { useAuthStore } from '@/stores/auth'

import 'element-plus/dist/index.css'
import './style.css'

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.use(router)
app.use(ElementPlus)

// 应用启动时恢复认证状态
const authStore = useAuthStore()
authStore.checkAuth()

app.mount('#app')
