<template>
  <h1>Prodotti</h1>
  <ul v-if="products.length">
    <li v-for="p in products" :key="p.id">
      <router-link :to="{ name:'productsdetail', params: {id: p.id} }">{{ p.id }} - {{ p.title }}</router-link>
    </li>
  </ul>
  <p v-else>Caricamento prodotti...</p>
</template>

<script>
export default{
  data(){
    return{
      products: []
    }
  },
  mounted(){
    fetch('https://fakestoreapi.com/products')
      .then(response => response.json())
      .then(data => this.products = data)   //associo la risposta alla mia property tramite chiamata asincrona 
      .catch(err => console.log(err.message))
  }
}
</script>


<style scoped>

</style>