<template>
    <div>
        <h1>Elenco posts</h1>
        <ul>
            <li v-for="post in posts" :key="post.id">{{ post.id }} {{ post.title}}</li>
        </ul>
    </div>
</template>

<script setup>
    import { onMounted } from 'vue';
    import getPosts from '../../composables/getPosts';

    const {posts} = getPosts()

</script>

<style scoped>

</style>