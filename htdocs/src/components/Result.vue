<template>
    <div class="blockResult">
        Tempo di reazione: {{ score }}ms
        <p><em>{{ message }}</em></p>
    </div>
</template>

<script>
export default{
    data(){
        return {
            message: ''
        }
    },
    props: ['score'],
    mounted(){
        switch(true){
            case this.score < 250:
                this.message = 'wooow!'
                break
            case this.score < 500:
                this.message = 'Good'
                break
            default:
                this.message = 'Snail pace'
        }
    }
}
</script>

<style scoped>
.blockResult{
    border:1px solid red;
    border-radius: 20px;
    width:200px;
    padding: 50px;
    text-align: center;
    margin:30px auto;
}
</style>