<template>
    <nav class="mobile-nav">
        <router-link to="/" class="mobile-nav__item">
            <i class="las la-home"></i>
        </router-link>

        <router-link to="/services" class="mobile-nav__item">
            <i class="las la-cube"></i>
        </router-link>

        <router-link to="/orders" class="mobile-nav__item">
            <i class="las la-shopping-bag"></i>
        </router-link>

        <router-link to="/files" class="mobile-nav__item">
            <i class="las la-folder"></i>
        </router-link>

        <router-link to="/settings" class="mobile-nav__item">
            <i class="las la-cog"></i>
        </router-link>
    </nav>
</template>

<script setup>
import { user } from '../auth.js'
import { useRouter } from 'vue-router'

const router = useRouter()
</script>