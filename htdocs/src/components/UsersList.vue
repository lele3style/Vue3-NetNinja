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
    import { onMounted, watch } from 'vue';
    import UserSingle from './UserSingle.vue';

    const props = defineProps(['users'])

    console.log(props.users, 'setup')           //array è vuoto

    onMounted(()=>{
        console.log(props.users, 'onMounted')   //array vuoto
    })

    watch(
        () => props.users,
        (newUsers) => { console.log(newUsers, 'watch') },    //array popolato
        { immediate: true, deep: true }                      //facoltativi: controllo subito e anche in valori annidati (deep)
    )
</script>

<style scoped>

</style>
