<template>
    <form @submit.prevent="handleSubmit($event)">
        <label for="email">Email</label>
        <input type="email" :placeholder="`Indirizzo email`" v-model="email" name="email"/>
        <label for="psw">Password</label>
        <input type="password" required v-model="psw" name="psw"/>
        <small v-if="pswError.length>0">{{ pswError }}</small>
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

        <label for="skills">Skills</label>
        <input type="text" name="skills" id="skills" @keyup="addSkill" v-model="tempSkill">
        <div>
            <ul>
                <li v-for="skill in skills" :key="skill" class="pill" @click="removeSkill(e,skill)">{{ skill }}</li>
            </ul>
        </div>

        <input type="submit" value="Invia" :disabled="!terms">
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

            tempSkill: '',
            skills: [],

            pswError: ''
        }
    },
    methods:{
        addSkill(e){
            let cleaner = this.tempSkill.replace(/,/g, '').trim()
            //se digito "," e ho del testo specificato e che non è già stato precedentemente inserito lo aggiungo tra le skills
            if(e.key === ',' && cleaner.length > 0 && !this.skills.includes(cleaner)){
                this.skills.push(cleaner)
                this.tempSkill = ''
            }else if(e.key === ',' && this.skills.includes(cleaner)){
                this.tempSkill = ''
            }
        },
        removeSkill(e,skill){
            this.skills = this.skills.filter(s => s !== skill)
        },
        handleSubmit(event){
            if(this.psw.length < 5){
                this.pswError = 'La password deve essere almeno di 5 caratteri'
            }else if( !/[A-Z]/.test(this.psw) ){
                this.pswError = 'La password deve contenere almeno una lettera maiuscola A-Z'
            }else{
                const formData = new FormData(event.target);
                console.log(formData)
            }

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
.pill{
    background-color: #eee; 
    padding:4px 8px; 
    border-radius: 10px; 
    margin:2px; 
    display: inline-block; 
    width: auto; 
    font-size: 11px;
    cursor: pointer;
}
small{font-size: 11px; color: red;}
</style>