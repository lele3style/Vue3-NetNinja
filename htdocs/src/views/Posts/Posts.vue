<template>
    <div>
        <h1>Elenco posts</h1>
        <PostsList :posts="posts"/>
    </div>
</template>

<script setup>
    import getPosts from '../../composables/getPosts';
    import PostsList from '../../components/PostsList.vue';

    const {posts} = getPosts()

</script>

<style scoped>

</style>