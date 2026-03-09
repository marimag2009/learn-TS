class StudentProfile {
    constructor(public  name : string , private id : number , private password : string , private paidFees : number , public schoolFees : number) {
    };

    get Password(): string {
        return this.password
    }

    get ID(): number {
        return this.id
    }

    private authorize(ID: number) {
        if (this.id !== ID) {
            throw new Error("unauthorized");
        }
    }

    ForgotPassword(id : number){
        this.authorize(id)
        return this.password
    }

    ChangePassword(id : number , newPass : string){
        this.authorize(id)
        this.password = newPass
    }

    RemainingFees(){
        return this.schoolFees - this.paidFees
    }

    deposit(id: number, amount: number) {
        this.authorize(id)
        if (amount <= 0) {
            throw new Error("invalid amount")
        }

        if (this.RemainingFees() === 0){
            throw new Error("you've paid all the fees")
        }

        this.paidFees += amount
    }
}

const student1 = new StudentProfile('mariam' , 24423 , 'mm22' , 3000 , 15000)
student1.ChangePassword(24423,'mm3445')
console.log(student1.Password)
console.log(student1.RemainingFees())
student1.deposit(24423,2000)
console.log(student1.RemainingFees())
