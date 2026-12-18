<template>
  <SignupForm/>
</template>

<script>
import SignupForm from './components/SignupForm.vue';



export default{
  components: { SignupForm },
  data(){
    return{
      
    }
  },
  methods:{
    
  }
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
</style>
