<template>
    <header class="header">

        <div class="header-left">

            <router-link to="/"  class="logo">
                <div class="logo-icon">
                    <i class="las la-wave-square"></i>
                </div>
            </router-link>

            <div class="search">

                <i class="las la-search"></i>

                <input class="input" type="text" placeholder="Поиск по услугам...">

            </div>

        </div>

        <div class="header-right">

            <div class="balance badge">

                <i class="las la-wallet"></i>

                <div>
                    <p>12 450 ₽</p>
                    <span>Баланс</span>
                </div>

            </div>

            <button class="notification">

                <i class="las la-bell"></i>

                <span class="counter">
                    3
                </span>

            </button>

            <div class="profile" v-if="user">

                <img src="https://sun9-24.userapi.com/s/v1/ig2/aoAxuoHe1CjtG0bv39teA3IoQs8qm1rBenKiLL8NJrAf7NS9MijOlYQxgHkAA19DBa5CZHs8hYgq-GwvMl3LARP8.jpg?quality=95&as=32x43,48x64,72x96,108x144,160x213,240x320,360x480,480x640,540x720,640x853,720x960,1080x1440,1280x1707,1440x1920,1920x2560&from=bu&u=W55VjN9AkGgBmpomax06gDwhVp_Em_rMkTB7CNnISQ8&cs=1920x0" alt="">

                <div class="profile-block">
                    <strong>Иван Иванов</strong>
                    <span>Агентство</span>
                </div>
            </div>

        </div>

    </header>
</template>