<template>
    <div class="block" @click="handleClick()" v-if="showBlock">
        <slot></slot>
    </div>
</template>

<script>
export default{
    props: ['delay', 'showBlock'],
    data(){
        return{
            showBlock: false
        }
    },
    methods:{
        handleClick(){
            this.showBlock = false
        }
    },
    mounted(){
        console.log('Block viene montato nel dom, timeout azione tra '+this.delay+'ms')
        setTimeout(() => {this.showBlock=true}, this.delay)
    },
    updated(){
        console.log('Block aggiornato dopo evento')
    },
    unmounted(){
        console.log('Block unmounted: quando esco dalla pagina (oppure rimuovo commentando il componente)')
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
