import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import axios from 'axios'
import Echo from 'laravel-echo'
import Pusher from 'pusher-js'
import { ZiggyVue } from 'ziggy-js';
import 'flatpickr/dist/flatpickr.css';
import { Russian } from 'flatpickr/dist/l10n/ru.js'
import phoneMask from './directives/phoneMask'

axios.defaults.withCredentials = true

const app = createApp(App)
app.use(router)
app.use(ZiggyVue)

app.directive('phone-mask', phoneMask)

app.mount('#app')