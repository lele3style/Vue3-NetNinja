const app = Vue.createApp({

    data(){
        return {
            url: 'https://www.thenetninja.co.uk',
            showBooks: true,

            books: [
                {title: 'titolo 1', author: 'autore 1', img: '1.jpg', isFav: true},
                {title: 'titolo 2', author: 'autore 2', img: '2.jpg', isFav: true},
                {title: 'titolo 3', author: 'autore 3', img: '3.jpg', isFav: true},
            ],

            x: 0,
            y: 0,
        }
    },
    methods: {
        toggleShowBooks(){
            this.showBooks = !this.showBooks
        },
        handleToggleFav(book){
            book.isFav = !book.isFav
        }
    },
    //proprietà calcolata: dipendono da altri dati
    computed: {
        filteredBooks(){
            return this.books.filter((book) => book.isFav)
        }
    }
    
})

app.mount('#app')