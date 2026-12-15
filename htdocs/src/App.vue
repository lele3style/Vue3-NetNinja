<template>
  <h1>{{ title }}</h1>

  <p>Halo!</p>
  <div v-if="showModal">
    <Modal theme="sale" @close="toggleModal">
      <h1>{{ header }}</h1>
      <p>{{text}}</p>
      <template v-slot:links> <!-- indico quale slot specifico popolare, non quello default -->
        <a href="#">link 1</a> <a href="#">link 2</a> 
      </template>
    </Modal>
  </div>
  <button @click="toggleModal">open modal</button><br> 
  <button @click.right="toggleModal">open modal by right mouse click</button><br>
  <button @click.shift="toggleModal">open modal with shift pressed</button><br>
  <button @click.alt="toggleModal">open modal with alt pressed</button><br>
  
</template>

<script>
import Modal from './components/Modal.vue';


export default {
  name: 'App',
  components: {Modal},
  data(){
    return {
      title: 'Titolo welcome!',
      header: 'intestazione della prop header',
      text: 'contenuto modale',
      showModal: false,
    }
  },
  methods: {
    handleClick(){
      const field = this.$refs.name_of_the_field
      console.log(field)

      field.classList.toggle('active');
      if (field.classList.contains('active')) {
          field.focus();
      } else {
          field.blur();
      }
    },
    toggleModal(){
      this.showModal = !this.showModal
    }
  }
  // components: {
  //   HelloWorld
  // }
}
</script>

<!-- stile globale anche se #app è esterno -->
<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  margin-top: 60px;
}
</style>
