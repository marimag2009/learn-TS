class Student{

    name : string;
    age : number;

    constructor(name : string , age : number){
        this.name = name;
        this.age = age;
    }

    calcBirthYear(){
        const currentYear= new Date().getFullYear();
        return currentYear - this.age;
    }

    logData(){
        console.log(
        'Name : ' + this.name + '\n' +
        'Age : ' + this.age + '\n' +
        'Birth Year : ' + this.calcBirthYear());
    }
}

const S1 = new Student('mariam' , 17)

S1.logData()