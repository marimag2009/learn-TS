//paypal

function processPaypalPayment(amount : number){
    console.log('connection to paypal api ....')
    console.log('connection to paypal api ....')
    console.log(`paypal fee ${0.03 * amount}`)
}

function refundPaypalPayment(amount : number) { 
    console.log(`Refunding ${amount} from paypal account`)
}

function getPaypalBalance () : number{
    return 1500
}

//Stripe


function processStripePayment(amount : number){
    console.log('connection to Stripe api ....')
    console.log('connection to Stripe api ....')
    console.log(`Stripe fee ${0.03 * amount}`)
}

function refundStripePayment(amount : number) { 
    console.log(`Refunding ${amount} from Stripe account`)
}

function getStripeBalance () : number{
    return 1500
}


function Checkout(method : string , amount  :number){
    if(method === 'paypal'){
        processPaypalPayment(amount)
    }else if(method === 'Stripe'){
        processStripePayment(amount)
    }
}
