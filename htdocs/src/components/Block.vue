<template>
    <div class="block">
        <slot></slot>
    </div>
</template>

<script>
export default{
    props: ['delay'],
    mounted(){
        console.log('Block viene montato nel dom, al momento del caricamento da App')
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
