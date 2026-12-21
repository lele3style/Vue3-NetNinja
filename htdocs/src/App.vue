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
    <p ref="p">Sono {{ name }} e ho {{ age }} anni</p>  <!--associo elemento a ref -->
    <button @click="handleClick">click me</button>
    <router-view />
  </main>
</template>


<script setup>
import {ref} from 'vue'   //importo libreria reference

  console.log('setup')

  //variabili non reattive
  let name = 'Mario'    
  let age = 30
  const p = ref(null)     //creo un reference

  const handleClick = () => {
    console.log('clicked', p.value) //accedo all'oggetto reference con .value
    p.value.classList.add('highlight')
    p.value.textContent = 'ciao '+name

    //non viene aggiornato NAME xkè non è una proprietà reactive, 
    //al secondo click vedo il nome modificato perchè ho cambiato nel DOM
    name = 'luigi'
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
