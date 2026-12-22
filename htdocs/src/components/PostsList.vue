<template>
    <div>
        <ul>
            <li v-for="post in posts" :key="post.id">{{ post.id }} {{ post.title}}</li>
        </ul>
    </div>
</template>

<script setup>
    const props = defineProps(['posts'])
</script>

<style scoped>

</style>