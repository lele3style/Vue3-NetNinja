<template>
    <div class="backdrop" @click.self="closeModal">
        <div class="modal" :class="{ sale: theme === 'sale'}">
            <slot></slot>
            <div class="actions">
                <slot name="links"/> <!-- assegno un name specifico a uno slot -->
            </div>
        </div>
    </div>
</template>

<script>
export default{
    props: [
        'header',
        'text',
        'theme'
    ],
    methods:{
        closeModal(){
            this.$emit('close') //chiama l'event listener @close del padre
        }
    }
}
</script>

<style scoped>
.modal{
    width: 400px;
    padding: 20px;
    margin:100px auto;
    border-radius: 10px;
    background-color: #fff;
}
.modal.sale{
    background-color: red;
    color: white !important;
}
.backdrop{
    position: fixed;
    top:0;
    left: 0;
    width: 100vw;
    height: 100vh;
    background-color: rgba(0,0,0,.5);
}
h1{color: aqua;}
p{font-style: normal;}
</style>