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
            showBlock: true
        }
    },
    methods:{
        handleClick(){
            this.showBlock = false
        }
    },
    mounted(){
        console.log('Block viene montato nel dom, al momento del caricamento da App')
    },
    updated(){
        console.log('Block aggiornato dopo click')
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
