import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router' // Importamos nuestro router
import './assets/main.css' // Importamos los estilos globales

import { defineCustomElements } from '@ionic/pwa-elements/loader'

const app = createApp(App)

app.use(createPinia()) // Activamos Pinia
app.use(router) // Activamos Vue Router

app.mount('#app')

defineCustomElements(window)
