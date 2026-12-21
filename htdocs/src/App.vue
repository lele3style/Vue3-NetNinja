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
    <button @click="handleNewName">Aggiungi nome</button>
    <button @click="handleClick">stop watching</button>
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
const search = ref('')
const names = ref(['pippo', 'pluto', 'paperino', 'topolino', 'mario', 'luigi'])
const matchingResult = computed(() => {
  return names.value.filter( (name)=> name.includes(search.value) )
})
const newName = ref('')
const handleNewName = () => {
  newName.value = 'Test' + Math.round(Math.random() * 100)
  names.value.push( newName.value )
}

//watch, esegue un'azione QUANDO CAMBIA di una proprietà reattiva
const stopWatch = watch(search, (newVal, oldVal) => {
  console.log('nuovo valore: '+newVal, oldVal)
})

//non specifico una proprietà, agisce su tutti i componenti reattivi all'INIZIO, posso non specificare il nome
const stopEffect = watchEffect( () => { 
  console.log('watchEffect search: ', search.value) 
  console.log('watchEffect newName: ', newName.value) 
})

const handleClick = () => {
  stopWatch()
  stopEffect()
}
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
