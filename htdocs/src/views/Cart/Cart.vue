<template>
    <div>
        <h1>Cart</h1>
        <p class="error" v-if="error">{{ error }}</p>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const cart = ref([])
const error = ref(null)
const load = async () => {
    try{
        let response  = await fetch('https://fakestoreapi.com/cartsxxx')
        if(!response.ok){
            throw Error('no data available')    //simulo errore
            // const data = await response.json()
            // console.log(data)
        }
    }catch(e){
        error.value = e.message
        console.log(error.value)
    }
}
load()
</script>

<style scoped>

</style>