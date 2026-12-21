<template>
    <div>
        <h1>Cart</h1>
        <p class="error" v-if="error">{{ error }}</p>
        <div v-if="cart.length">
            <div v-for="c in cart" :key="c.userId" class="cart">
                User id {{ c.userId }}
                <span class="prod" v-for="(prod, index) in c.products" :key="index">Prodotto{{ prod.productId }} - qnt.{{ prod.quantity }}</span>
            </div>
        </div>
        <p v-else>Loading...</p>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const cart = ref([])
const error = ref(null)
const load = async () => {
    try{
        let response  = await fetch('https://fakestoreapi.com/carts')
        if(response.ok){
            // throw Error('no data available')    //simulo errore
            const data = await response.json()
            cart.value = data
            console.log(data)
        }
    }catch(e){
        error.value = e.message
        console.log(error.value)
    }
}
load()
</script>

<style scoped>
.cart{
    border:1px solid #ddd;
    background-color: #f4f4f4;
    border-radius:10px;
    margin:5px;
    padding:10px;
    display: inline-block;
}
.cart .prod{
    display: block;
    border-top: 1px solid #999;
    padding:5px
}
</style>