<template>
    <div>
        <h3>{{ user.username }}</h3>
        <p>(id {{ user.id }}) {{ snippet }}</p>
    </div>
</template>

<script setup>
import { computed } from '@vue/reactivity';

const props = defineProps(['user'])

const snippet = computed(()=>{
    return props.user.name.firstname + ' ' + props.user.name.lastname
})
</script>

<style lang="scss" scoped>

</style>