interface Playable{
    play(name : string) : void
    read(content : string) : string
    name : string
}

const obj : Playable = {
    name :'mariam',
    play(name : string){
        console.log(`${name} is playing`)
    },
    read(content : string){
        return content
    }
}

obj.play('mariam')

class Person implements Playable{
    name : string = 'mariam';

    play(name: string){
        
    }

    read(content: string): string {
        return content
    }
}


abstract class Eatable{
    fly(){
        console.log('this is fly func')
    }
}

class Person extends Eatable{}

