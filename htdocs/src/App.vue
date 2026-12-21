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
    <button @click="age++">Aumenta età</button>
    <input type="text" v-model="name">
    <router-view />
  </main>
</template>


<script setup>
import {ref} from 'vue'   //importo libreria reference

  console.log('setup')

  //variabili reattive
  let name = ref('Mario')    
  let age = ref(30)
  const p = ref(null)     //creo un reference

  const handleClick = () => {
    console.log('clicked', p.value) //accedo all'oggetto reference con .value
    p.value.classList.add('highlight')
    p.value.contentText = 'Io invece sono '+ name.value + ' e ho ' + age.value + ' anni'

    //vengono aggiornate direttamente le refs perchè reattive (anche se prima di modificarle ho cambiato il valore di p)
    name.value = 'luigi'
    age.value += 3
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
