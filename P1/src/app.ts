import { addProduct } from "./utils";
import { getProductById } from "./utils";  
import { updateProduct } from "./utils";  
import { deleteProduct } from "./utils";  
import { addItemToCart } from "./utils";  
import { createReceipt } from "./utils";  
import { deleteItem } from "./utils";
import { cartItems } from "./database";
import { products } from "./database";


const newProduct = addProduct({id: 11,name: 'Salad' ,price: 25 ,category: 'Foood',inStock: true})
console.log(products)

console.log('------------------')

const product = getProductById(1)
console.log(product)

console.log('------------------')

console.log(product)
updateProduct(1,'price' , 1200)
console.log(product)

console.log('------------------')

console.log(getProductById(3))
deleteProduct(3)
console.log(getProductById(3))

console.log('------------------')

console.log(cartItems)
addItemToCart(1,3)
addItemToCart(2,2)
addItemToCart(4,1)
console.log(cartItems)

console.log('------------------')

console.log(createReceipt(cartItems , 'cash' , 'processing'))

console.log('------------------')

deleteItem(2)
console.log(cartItems)

