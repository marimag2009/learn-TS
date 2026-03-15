type transactionTypes = 'Deposit' | 'Withdraw' | 'Transfare'

type Transaction = {
    accountName : string,
    transaction : transactionTypes,
    amount : number,
    balance : number,
    date : Date
}

abstract class PaymentProvider{
    abstract processPayment(amount : number) : void;
    abstract refund(amount : number) : void;
    abstract getBalance() : number
    protected  abstract pin : number
    protected  abstract balance : number
    protected  abstract accountName : string
    transactions: Transaction[] = []

    validateAmount(amount : number ):void{
        if (amount <= 0 ) throw new Error('invalid amount')
    }

    checkout(pin : number , amount : number ) : void{
        this.authorize(pin)
        this.validateAmount(amount)
        this.processPayment(amount)
    }

    protected authorize(pin: number) {
    if (this.pin !== pin) {
        throw new Error("unauthorized")
    }
    }

    changePin(oldPin : number , newPin : number){
        this.authorize(oldPin)
        this.pin = newPin
    }

    deposit(pin: number, amount: number) {
        this.authorize(pin)
        this.validateAmount(amount)
        this.balance += amount

        this.transactions.push({
            accountName : this.accountName,
            transaction : 'Deposit',
            amount : amount,
            balance : this.balance,
            date: new Date()
        })
    }

    withdraw(pin : number , amount : number){
        this.authorize(pin)
        this.validateAmount(amount)
        this.balance -= amount

        this.transactions.push({
            accountName : this.accountName,
            transaction : 'Withdraw',
            amount : amount,
            balance : this.balance,
            date: new Date()
        })
    }

    transfare(pin : number , receiverAccount : PaymentProvider , amount : number){
        this.authorize(pin)
        this.validateAmount(amount)

        this.balance -= amount

        receiverAccount.balance += amount

        this.transactions.push({
            accountName : this.accountName,
            transaction : 'Transfare',
            amount : amount,
            balance : this.balance,
            date: new Date()
        })

        receiverAccount.transactions.push({
            accountName : receiverAccount.accountName,
            transaction : 'Transfare',
            amount : amount,
            balance : receiverAccount.balance,
            date: new Date()
        })
    }

    getTransactions(pin : number){
        this.authorize(pin)
        return this.transactions
    }

}

class PaypalProvider extends PaymentProvider{
    constructor( protected  balance: number,  protected  pin: number,  protected  accountName: string) {
        super();
    }

    processPayment(amount: number): void {
        console.log('connection to paypal api ....')
        console.log('connection to paypal api ....')
        console.log(`paypal fee ${0.03 * amount}`)
    }

    refund(amount: number): void {
        console.log(`Refunding ${amount} from paypal account`)
    }

    getBalance(): number {
        return this.balance
    }
}

class StripeProvider extends PaymentProvider{
    constructor( protected  balance: number,  protected  pin: number, protected  accountName: string) {
        super();
    }

    processPayment(amount: number): void {
        console.log('connection to Strip api ....')
        console.log('connection to Strip api ....')
        console.log(`Strip fee ${0.03 * amount}`)
    }

    refund(amount: number): void {
        console.log(`Refunding ${amount} from Strip account`)
    }

    getBalance(): number {
        return this.balance
    }
}

class CryptoProvider extends PaymentProvider{
    constructor( protected  balance: number,  protected  pin: number, protected  accountName: string) {
        super();
    }

    processPayment(amount: number): void {
        console.log('connection to Crypto api ....')
        console.log('connection to Crypto api ....')
        console.log(`Crypto fee ${0.03 * amount}`)
    }

    refund(amount: number): void {
        console.log(`Refunding ${amount} from Crypto account`)
    }

    getBalance(): number {
        return this.balance
    }
}

const acc1 = new PaypalProvider(3020 , 2234 , 'mariam')
const acc2 = new PaypalProvider(4000 , 4453 , 'sarah')

acc1.transfare(3343 , acc2 , 20)

console.log(acc1.getBalance())
console.log(acc2.getBalance())
console.log(acc1.getTransactions(2234))
console.log(acc2.getTransactions(4453))