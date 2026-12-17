<template>
    <h1>{{ gameTitle }}</h1>
    <button :disabled="isPlaying" @click="startPlay()">Inizia</button>
    <Result v-if="showResult" :score="score"></Result>
    <Block :delay="delay" v-if="isPlaying" @end="endGame">Click me</Block>
</template>

<script>
import Block from './components/Block.vue';
import Result from './components/Result.vue';


export default{
  components: { Block, Result },
  data(){
    return{
      gameTitle: 'Ninja Reaction Timer',
      isPlaying: false,
      delay: null,

      score: null,
      showResult: false
    }
  },
  methods:{
    startPlay(){
      this.isPlaying = !this.isPlaying,
      this.delay = 2000 + Math.random() * 5  //numero casuale tra 2-7 secondi
      this.showResult = false
    },
    endGame(time){
      console.log('Punteggio nell\'evento padre ricevuto: '+time)
      this.isPlaying = false
      this.score = time+'ms'
      this.showResult = true
    }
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
