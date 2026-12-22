<template>
    <div>
        <ul>
            <li v-for="post in posts" :key="post.id">
                <router-link :to="{name: 'postsdetail', params: {id: post.id}}">
                    {{ post.title }} (id {{ post.id }})
                </router-link>
            </li>
        </ul>
    </div>
</template>

<script setup>
    const props = defineProps(['posts'])
</script>

<style scoped>

</style>