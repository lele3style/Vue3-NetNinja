import { ref } from "vue"

const getCart = () => {

    const cart = ref(null)
    const error = ref(null)

    const load = async (id) => {
        error.value = null
        cart.value = null
        try{
            let response = await fetch('https://fakestoreapi.com/carts/'+id)

            if(!response.ok){
                throw Error(`Carrello non disponibile (HTTP ${response.status})`)
            }
            
            cart.value = await response.json()

        }catch(e){
            error.value = e.message
            console.log(error.value)
        }
    }


    return {cart, error, load}
}

export default getCart
