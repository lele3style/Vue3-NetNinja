<template>
  <h1>Users</h1>
  <UsersList v-if="show" :users="users"/>
  <button @click="handleClick">toggle users</button>
  <button @click="deleteUser">delete last users</button>
</template>

<script setup>
    import UsersList from '../../components/UsersList.vue';
    import { ref } from 'vue'

    const users = ref([])
    const show = ref(true)
    fetch('https://fakestoreapi.com/users')
        .then(response => response.json())
        .then(data => users.value = data);
    
    const handleClick = () => {
        show.value = !show.value
    }
    const deleteUser = () => {
        users.value.pop()
    }
</script>


<style scoped>

</style>