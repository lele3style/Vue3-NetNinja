<template>
    <div>
        <PostsDetail v-if="post" :post="post"/>
        <p v-else>Post non trovato.</p>
    </div>
</template>

<script setup>
    import { computed } from 'vue'
    import PostsDetail from '../../components/PostsDetail.vue'
    import getPosts from '../../composables/getPosts'

    const props = defineProps(['id'])
    const { posts } = getPosts()
    const post = computed(() => posts.value.find(item => item.id === Number(props.id)))


</script>

<style scoped>

</style>
