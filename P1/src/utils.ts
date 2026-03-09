import { products } from "./database";
import type {Product } from "./types";
import type {Reciept } from "./types";
import { cartItems } from "./database";
import type {CartItem } from "./types";
import type { PaymentMethod } from "./types";
import type { OrderStatus } from "./types";


//Create
function addProduct(productData: Product) {
	products.push(productData);
}


//Read
function getProductById(id: number){
	const product =  products.find(product => product.id === id);
	if (product){
		return product
	}else{
		return undefined
	}
}


//Update
function updateProduct(id : number , updateField : string , updateData : any){
	const product = getProductById(id);
	product[updateField] = updateData;
}


//Delete
function deleteProduct(id: number){
	const product = getProductById(id)
	if (product){
		products.splice(products.findIndex(product => product.id === id), 1);
	}else{
		return undefined 
	}
}


//Build Receipt

function addItemToCart(id: number, quantity: number) {
  	cartItems.push({ product: getProductById(id), quantity });
}


function createReceipt(items : Product[], paymentI : PaymentMethod , statusI:OrderStatus) : Reciept{
	items = cartItems;
	let total = 0
	for (let i = 0; i < items.length; i++) {
    	total += items[i].product.price * items[i].quantity;
    };
	const payment = paymentI
	const status = statusI
	return {items,total,payment,status};
}


function deleteItem(id:number){
	for (let i = 0; i < cartItems.length; i++) {
		if (cartItems[i].product.id === id) {
      		cartItems.splice(i, 1);
    	}
	};
}

export{addProduct , getProductById , updateProduct , deleteProduct , addItemToCart , createReceipt , deleteItem};