import { person } from "./types"

export default function introducePerson(person: person): void {
    const { nome, age, pronoun, isMarried } = person
    console.log(`${nome} is ${age} year old age ${pronoun} ${isMarried ? ' is' : 'is not'} married `)
}