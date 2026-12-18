<template>
    <form>
        <label for="email">Email</label>
        <input type="email" :placeholder="`Indirizzo email`"/>
    </form>
</template>

<script setup>

</script>

<style scoped>
form{
    background-color: #fff;
    width: 400px;
    border-radius: 20px;
    padding:20px;
    margin: 50px auto;
}
label, input{display: block; text-align: left; width: 100%;}
</style>