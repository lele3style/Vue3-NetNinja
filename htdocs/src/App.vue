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
    <p>{{ tipoRef.name }} - {{ tipoRef.age }} anni</p>
    <button @click="handleClickRef">aggiorna Ref</button>

    <p>{{ tipoReactive.name }} - {{ tipoReactive.age }} anni</p>
    <button @click="handleClickReactive">aggiorna Reactive</button>
    <router-view />
  </main>
</template>


<script setup>
import {reactive, ref} from 'vue'   //importo libreria reference

  console.log('setup')

  //variabili reattive
  let tipoRef = ref({name: 'Mario', age: 30})             //si può usare per ogni valore
  let tipoReactive = reactive({name: 'Mario', age: 30})   //usare solo x array o object!

  //accedo ai valori tramite .value
  const handleClickRef = () => {
    tipoRef.value.name = 'Super Mario Bros'
    tipoRef.value.age = 31
  }

  //accedo ai valori direttamente con la chiave dell'oggetto
  const handleClickReactive = () => {
    tipoReactive.name = 'Luigi'
    tipoReactive.age = 31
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
