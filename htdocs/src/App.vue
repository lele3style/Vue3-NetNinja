<template>
  <nav aria-label="Navigazione principale">
    <router-link :to="{name: 'home'}">Home</router-link>
    <router-link :to="{name: 'about'}">About</router-link>
    <router-link :to="{name: 'jobs'}">Jobs</router-link>
    <router-link :to="{name: 'products'}">Products</router-link>
  </nav>
  <main>
    <!-- <button @click="redirect">Redirect</button>
    <button @click="back">Go back</button>
    <button @click="forward">Go forward</button> -->
    <p>{{ welcome }}</p>
    <input type="text" v-model="search">
    <ul>
      <li v-for="name in matchingResult" :key="name">{{ name }}</li>
    </ul>
    <router-view />
  </main>
</template>


<script setup>
import { computed } from '@vue/reactivity';
import {reactive, ref, watch} from 'vue'

const name = 'pippo'

// proprietà calcolata e reattiva
const welcome = computed(()=>{
  return 'Welcome '+name
})
const search = ref('')
const names = ref(['pippo', 'pluto', 'paperino', 'topolino', 'mario', 'luigi'])
const matchingResult = computed(() => {
  return names.value.filter( (name)=> name.includes(search.value) )
})

//watch, esegue un'azione al cambiamento di una proprietà reattiva
watch(search, (newVal, oldVal) => {
  console.log('nuovo valore: '+newVal, oldVal)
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
