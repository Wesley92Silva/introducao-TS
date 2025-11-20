import { person, people } from "./types"
import introducePerson from "./introducePerson"

let myName = 'Wesley'

console.log(`Hi, I'm ${myName}. Welcome to the 'JavaScript for QA's series!`)

let color
console.log(typeof (color))

color = 'Pink'
console.log(typeof (color))
color = true
console.log(typeof (color))

const nome: string = 'Tom'
const age: number = 36
const pronoun: string = 'He'
const isMarried = true

const tom: person = {
    nome: nome,
    age: age,
    pronoun: pronoun,
    isMarried: isMarried
}

introducePerson(tom)

const ana: person = {
    nome: 'Ana',
    age: 25,
    pronoun: 'she'
}

introducePerson(ana)


const gregory: person = {
    nome: 'Gregory',
    age: 18,
    pronoun: 'she',
    isMarried: false
}

const pessoas: people = [
    tom,
    ana,
    gregory
]

introducePerson(pessoas[2])


enum dbActions{
    create,
    read,
    update,
    delete
}

function runDbAction(action: dbActions){
    switch(action){
        case 0:
            console.log('Creating...')
            break
        case 1:
            console.log('Reading...')
            break
        case 2:
            console.log('Updating...')
            break
        case 3:
            console.log('Deleting...')
            break
        default:
            console.log('Oops, invalid data base action!')
            break
    }
}

runDbAction(0)
runDbAction(1)
runDbAction(2)
runDbAction(3)

console.log('')

runDbAction(dbActions.update)

enum requestAcition{
    get = 1,
    post,
    patch,
    put,
    delete
}

function runRequest(verb: requestAcition){
    switch(verb){
        case 1:
            console.log('Getting...')
            break
        case 2:
            console.log('Posting...')
            break
        case 3:
            console.log('Patching...')
            break
        case 4:
            console.log('Putting...')
            break
        case 5:
            console.log('Deleting...')
            break
        default:
            console.log('Oops, invalid data base action!')
            break
    }
}

console.log('')

runRequest(1)
runRequest(5)
runRequest(0)