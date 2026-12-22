<template>
    <div>
        {{ props.post.id }} {{ props.post.title }}
        <p>{{ snippet }}</p>
        <p>
            <span v-for="(tag, index) in props.post.tags" :key="index"> #{{ tag }} </span>
        </p>
    </div>
</template>

<script setup>
    import { computed } from 'vue';

    const props = defineProps(['post'])

    const snippet = computed( () => {
       return props.post.description.substring(0,28)+'...'
    })
</script>

<style lang="scss" scoped>

</style>
