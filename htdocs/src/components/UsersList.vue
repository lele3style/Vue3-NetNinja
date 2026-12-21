<template>
    <div>
        <ul>
            <li v-for="u in users" :key="u.id">
                {{ u.id }} - {{ u.username }}
            </li>
        </ul>
    </div>
</template>

<script setup>
    defineProps(['users'])
</script>

<style scoped>

</style>
