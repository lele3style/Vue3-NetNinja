<template>
  <nav aria-label="Navigazione principale">
    <router-link :to="{name: 'home'}">Home</router-link>
    <router-link :to="{name: 'about'}">About</router-link>
    <router-link :to="{name: 'jobs'}">Jobs</router-link>
    <router-link :to="{name: 'products'}">Products</router-link>
    <router-link :to="{name: 'users'}">Utenti</router-link>
    <router-link :to="{name: 'cart'}">Carrello</router-link>
    <router-link :to="{name: 'posts'}">Posts</router-link>
  </nav>
  <main>
    <!-- <button @click="redirect">Redirect</button>
    <button @click="back">Go back</button>
    <button @click="forward">Go forward</button> -->
    <p>{{ welcome }}</p>
    <router-view />
  </main>
</template>


<script setup>
import { computed } from '@vue/reactivity';
import {reactive, ref, watch, watchEffect} from 'vue'

const name = 'pippo'

// proprietà calcolata e reattiva
const welcome = computed(()=>{
  return 'Welcome '+name
})
</script>

<!-- stile globale anche se #app è esterno -->
<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #444;
  margin-top: 60px;
}

nav {
  display: flex;
  justify-content: center;
  gap: 20px;
}

nav a {
  color: inherit;
}

nav a.router-link-exact-active {
  color: #087354;
  font-weight: bold;
}
.highlight{background-color: #fc0;}
</style>
