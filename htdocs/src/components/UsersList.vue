<template>
    <div>
        <ul>
            <li v-for="u in users" :key="u.id">
                <UserSingle :user="u"/>
            </li>
        </ul>
    </div>
</template>

<script setup>
    import { onMounted, onUnmounted, onUpdated } from 'vue';
    import UserSingle from './UserSingle.vue';

    const props = defineProps(['users'])

    onMounted(()=>{ console.log('componente onMounted') })
    onUpdated(() => {console.log('componente onUpdated')})
    onUnmounted(() => {console.log('componente onUnmounted')})  //smontato = eliminato dal dom
</script>

<style scoped>
li{
    border:1px solid #ddd;
    background-color: #f4f4f4;
    border-radius:10px;
    margin:5px;
    padding:10px;
    display: inline-block;
}
</style>
