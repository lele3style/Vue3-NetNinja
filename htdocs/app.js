const app = Vue.createApp({

    data(){
        return {
            showBooks: true,

            title: 'valore del titolo',
            author: 'Brandon',
            age: 45
        }
    },
    methods: {
        toggleShowBooks(){
            this.showBooks = !this.showBooks
        },
        handleEvent(e, data){
            console.log('event', e) //event è sempre il primo argomento, se non c'è nulla è sottointeso
            if(data){
                console.log('Visualizzo il parametro specifico passato: '+data)
            }
        }
    }
    
})

app.mount('#app')