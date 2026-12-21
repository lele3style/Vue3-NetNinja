<template>
  <h1>Users</h1>
</template>

<script setup>
    import { ref } from 'vue'

    const users = ref([])
    fetch('https://fakestoreapi.com/users')
        .then(response => response.json())
        .then(data => console.log(data));
    
</script>


<style scoped>

</style>