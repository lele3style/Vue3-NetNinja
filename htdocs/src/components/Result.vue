<template>
    <div class="blockResult">
        Tempo di reazione: {{ score }}
    </div>
</template>

<script>
export default{
    props: ['score']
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