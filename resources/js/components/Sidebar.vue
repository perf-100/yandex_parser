<template>
    <aside class="sidebar">

        <router-link to="/" class="logo">
            <div class="logo-icon">
                <i class="las la-wave-square"></i>
            </div>

            <div class="logo-text">
                <span>Тестовое</span>
                <span>задание</span>
            </div>
        </router-link>

        <nav class="menu">

            <router-link to="/" class="menu-item" active-class="active">
                <i class="las la-home"></i>
                <span>Главная</span>
            </router-link>

            <router-link to="/services" class="menu-item" active-class="active">
                <i class="las la-cube"></i>
                <span>Услуги</span>
            </router-link>

            <router-link to="/orders" class="menu-item" active-class="active">
                <i class="las la-shopping-bag"></i>
                <span>Мои заказы</span>
            </router-link>

            <router-link to="/files" class="menu-item" active-class="active">
                <i class="las la-folder"></i>
                <span>Файлы</span>
            </router-link>

            <router-link to="/settings" class="menu-item" active-class="active">
                <i class="las la-cog"></i>
                <span>Настройки</span>
            </router-link>

        </nav>

        <div class="support-box">

            <div class="support-box_block">
                <i class="las la-headset"></i>

                <div>
                    <h3>Нужна помощь?</h3>

                    <p>
                        Наша поддержка на связи 24/7
                    </p>
                </div>

            </div>


            <button class="btn btn-full btn_light">
                Связаться
            </button>
        </div>

    </aside>
</template>
