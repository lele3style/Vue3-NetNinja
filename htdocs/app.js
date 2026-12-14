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
        handleEvent(){
            console.log('event')
        }
    }
    
})

app.mount('#app')