<template>
  <h1>{{ title }}</h1>

  <p>Halo!</p>
  <Teleport to="#modals" v-if="showModal[0]">
    <Modal theme="sale" @close="toggleModal(0)">
      <h1>Modale 1</h1>
      <p>testo 1</p>
      <template v-slot:links> <!-- indico quale slot specifico popolare, non quello default -->
        <a href="#">link 1</a> <a href="#">link 2</a> 
      </template>
    </Modal>
  </Teleport>

  <Teleport to="body" v-if="showModal[1]">
    <Modal theme="sale" @close="toggleModal(1)">
      <h1>Modale 2</h1>
      <p>testo 2</p>
      <template v-slot:links> <!-- indico quale slot specifico popolare, non quello default -->
        <a href="#">link 1</a> <a href="#">link 2</a> 
      </template>
    </Modal>
  </Teleport>
  <button @click="toggleModal(0)">open modal 1</button><br> 
  <button @click="toggleModal(1)">open modal 2</button><br> 
  
</template>

<script>
import Modal from './components/Modal.vue';


export default {
  name: 'App',
  components: {Modal},
  data(){
    return {
      title: 'Titolo welcome!',
      showModal: [false,false]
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
    toggleModal(idx){
      this.showModal[idx] = !this.showModal[idx]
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
