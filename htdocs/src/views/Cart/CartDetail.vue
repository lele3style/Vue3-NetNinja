<template>
    <div>
        <h1>Dettaglio carrello {{ props.id }}</h1>
        <p v-if="error">{{ error }}</p>
        <ul v-else-if="cart">
            <li v-for="product in cart.products" :key="product.productId">
                Prodotto {{ product.productId }} - Quantità {{ product.quantity }}
            </li>
        </ul>
    </div>
</template>

<script setup>
import getCart from '../../composables/getCart';

const props = defineProps(['id'])
const {cart, error, load} = getCart()

import { watch } from 'vue'

//load(props.id)
watch(() => props.id, load, { immediate: true })
</script>

<style lang="scss" scoped>

</style>
