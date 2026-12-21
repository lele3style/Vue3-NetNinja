<template>
  <h1>Users</h1>
  <UsersList :users="users"/>
</template>

<script setup>
    import UsersList from '../../components/UsersList.vue';
    import { ref } from 'vue'

    const users = ref([])
    fetch('https://fakestoreapi.com/users')
        .then(response => response.json())
        .then(data => users.value = data);
    
</script>


<style scoped>

</style>