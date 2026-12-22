//1) importo ref perchè qui non sarebbe definito
import { ref } from 'vue';

//2) esternalizzo le chiamate creando una funzione preferibilmete come il nome del file
const getPosts = () =>{

    const posts = ref([])
    posts.value = [
        {
            "id": 1, "title": "titolo 1", 
            "description": "Descrizione 1 di Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor", 
            "tags": ["banana", "apple", "kiwi"]
        },
        {
            "id": 2, "title": "titolo 2", 
            "description": "Descrizione 2 di Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor", 
            "tags": ["cocco", "apple", "milk"]
        },
        {
            "id": 3, "title": "titolo 3", 
            "description": "Descrizione 3 di Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor", 
            "tags": ["coffee", "milk", "sugar"]
        },
    ]

    //3) dato che non accedo ai dati qui dentro la funzione, devo ritornare quello che mi serve
    return {posts}
}

//4) per rendere importabile la funzione in altri file devo esportarla
export default getPosts