<template>
    <div class="block" @click="stopTimer()" v-if="showBlock">
        <slot></slot>
    </div>
</template>

<script>
export default{
    props: ['delay'],
    data(){
        return{
            showBlock: false,
            timer: null,
            reactionTime: 0
        }
    },
    methods:{
        startTimer(){
            console.log('timer avviato')
            this.timer = setInterval( () =>{
                this.reactionTime += 10
            }, 10)
        },
        stopTimer(){
            console.log(this.reactionTime)
            this.$emit('end', this.reactionTime)   //dichiaro il nome dell'evento che genero e, come 2° argomento, i dati che voglio passare
            clearInterval(this.timer)
            this.showBlock = false
        }
    },
    mounted(){
        console.log('Block viene montato nel dom, timeout azione tra '+this.delay+'ms')
        setTimeout(() => {
            this.showBlock=true
            this.startTimer()
        }, this.delay)
    }
}
</script>

<style scoped>
.block{
    width: 400px;
    padding: 10px;
    background-color: aqua;
    margin: 40px auto;
    text-align: center;
}
</style>
