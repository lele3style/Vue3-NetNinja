//1) importo ref perchè qui non sarebbe definito
import { ref } from 'vue';

//2) esternalizzo le chiamate creando una funzione preferibilmete come il nome del file
const getCarts = () =>{

    const cart = ref([])
    const error = ref(null)
    const load = async () => {
        try{
            let response  = await fetch('https://fakestoreapi.com/carts')
            if(response.ok){
                // throw Error('no data available')    //simulo errore
                const data = await response.json()

                cart.value = data.map( item=>({
                        id : item.id,
                        userId : item.userId,
                        products: item.products
                        })
                    )

                //limito i dati: restituisco solo elementi che mi servono
                console.log( cart.value )
            }else{
                throw Error('dati non disponibili')
            }
        }catch(e){
            error.value = e.message
            console.log(error.value)
        }
    }

    //3) dato che non accedo ai dati qui dentro la funzione, devo ritornare quello che mi serve
    return {cart, error, load}
}

//4) per rendere importabile la funzione in altri file devo esportarla
export default getCarts