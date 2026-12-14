const app = Vue.createApp({

    data(){
        return {
            title: 'valore del titolo',
            author: 'Brandon',
            age: 45
        }
    },
    methods: {
        changeTitle(title){
            this.title = title
        }
    }
    
})

app.mount('#app')