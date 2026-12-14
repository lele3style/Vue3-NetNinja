const app = Vue.createApp({

    data(){
        return {
            showBooks: true,

            title: 'valore del titolo',
            author: 'Brandon',
            age: 45,

            x: 0,
            y: 0,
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
        },
        handleEventMove(e){
            this.x = e.offsetX
            this.y = e.offsetY
        }
    }
    
})

app.mount('#app')