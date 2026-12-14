const app = Vue.createApp({

    data(){
        return {
            title: 'valore del titolo',
            author: 'Brandon',
            age: 45
        }
    },
    methods: {
        changeTitle(){
            this.title = 'Nuovo Titolo!'
        }
    }
    
})

app.mount('#app')