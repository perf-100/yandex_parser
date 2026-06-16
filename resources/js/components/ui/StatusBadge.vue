<template>
    <span class="badge__status" :class="className">
        {{ label }}
    </span>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
    status: String
})

const className = computed(() => ({
    ok: props.status === 'active',
    fail: props.status === 'disabled' || props.status === 'in_progress'
}))

const label = computed(() => 
    props.status === 'active' ? 'Активен' :
    props.status === 'disabled' ? 'Выключен' :
    props.status === 'done' ? 'Выполнена' :
    'Статус отсутствует'
)
</script>