import { createRouter, createWebHistory } from 'vue-router'

import HomePage from './pages/HomePage.vue'
import LoginPage from './pages/LoginPage.vue'
import RegistrationPage from './pages/RegistrationPage.vue'

import { user, fetchUser, authInitialized } from './auth.js'


const routes = [
    { path: '/', component: HomePage, meta: { requiresAuth: true, title: 'Главная', back: false }},
    { path: '/login', component: LoginPage, meta: { guest: true, title: 'Вход в систему', back: false } },
    { path: '/registration', component: RegistrationPage, meta: { guest: true, title: 'Регистрация', back: true } },
]

const router = createRouter({
    history: createWebHistory(),
    routes,
})

router.beforeEach(async (to, from, next) => {
    if (user.value === null) {
        try {
            await fetchUser()
        } catch { }
    }

    if (to.meta.requiresAuth && !user.value) {
        return next('/login')
    }

    if (to.meta.guest && user.value) {
        return next('/')
    }

    next()
})

export default router