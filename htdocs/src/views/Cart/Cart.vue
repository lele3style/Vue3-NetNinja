<template>
    <div>
        <h1>Cart</h1>
        <p class="error" v-if="error">{{ error }}</p>
        <div v-if="cart.length">
            <div v-for="c in cart" :key="c.userId" class="cart">
                <router-link :to="{ name:'cartdetail', params:{id: c.id} }">
                    User id {{ c.userId }}
                    <span class="prod" v-for="(prod, index) in c.products" :key="index">
                        Prodotto{{ prod.productId }} - qnt.{{ prod.quantity }}
                    </span>
                </router-link>
            </div>
        </div>
        <p v-else>Loading...</p>
    </div>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import getCarts from '../../composables/getCarts';  //non serve .js

const {cart, error, load} = getCarts()  //dichiaro le costanti che mi restituisce la funzione per poterle poi usare

onMounted:{
    load()
}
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