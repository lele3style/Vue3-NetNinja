<template>
  <h1>Product detail {{ id }}</h1>
  <div v-if="product">
    <p>{{ product.title }}</p>
  </div>
</template>

<script>

export default{
  props: ['id'],
  data(){
    return {
      product: null
    }
  },
  mounted(){
    fetch('https://fakestoreapi.com/products/'+this.id)
      .then(response => response.json())
      .then(data => this.product = data)
  }
}
</script>

<style scoped>

</style>
