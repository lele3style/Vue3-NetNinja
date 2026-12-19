<template>
    <form>
        <label for="email">Email</label>
        <input type="email" :placeholder="`Indirizzo email`" v-model="email" name="email"/>
        <label for="psw">Password</label>
        <input type="password" required v-model="psw" name="psw"/>
        <label for="role">Ruolo</label>
        <select name="role" v-model="role">
            <option value="developer">Web Developer</option>
            <option value="designer">Web Designer</option>
        </select>
        <label for="terms">Accetta privacy</label>
        <input type="checkbox" name="terms" id="terms" v-model="terms">

        <div>
            <label for="item1">Item 1</label>
            <input type="checkbox" name="items" v-model="items" value="items1">
            <label for="item2">Item 2</label>
            <input type="checkbox" name="items" v-model="items" value="items2">
            <label for="item1">Item 3</label>
            <input type="checkbox" name="items" v-model="items" value="items3">
        </div>

        <input type="submit" value="Invia" @click.prevent="" :disabled="!terms">
    </form>

    <p>{{ email }}</p>
    <p>{{ psw }}</p>
    <p>{{ role }}</p>
    <p>{{ terms }}</p>
    <p>{{ items }}</p>
</template>

<script>
export default{
    data(){
        return{
            email: '',
            psw: '',
            role: '',
            terms: false,
            items: [],
        }
    }
}
</script>

<style scoped>
form{
    background-color: #fff;
    width: 400px;
    border-radius: 20px;
    padding:20px;
    margin: 50px auto;
    text-align: left;
}
label, input, select{display: block; text-align: left; width: 100%;}
input[type="checkbox"],input[type="submit"]{text-align: left;display: inline-block; width: auto;}
</style>