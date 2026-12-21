<template>
    <div>
        <h1>Cart</h1>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const cart = ref([])
const load = async () => {
    try{
        let response  = await fetch('https://fakestoreapi.com/carts')
        if(response.ok){
            const data = await response.json()
            console.log(data)   //mostro i dati quando ho ricevuto tutto
        }
    }catch(e){
        console.log(e.message)
    }
}
load()
</script>

<style scoped>

</style>