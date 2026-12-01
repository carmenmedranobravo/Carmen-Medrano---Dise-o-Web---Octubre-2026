
// LET: variable normal; se puede cambiar a lo largo de la ejecución --> camelCase
// CONST: es una variable constante, la creas y la identificas al principio y luego a lo largo de la ejecución ya no se puede cambiar --> UPPER_SNAKE-CASE




let string = 'caracteres' // Sí uso `` (tilde oberta); es mas versátil
console.log(string)

let pruebaString = 'Hola ' +  'Daniel' //  Se concatenan 
console.log(pruebaString)

let number = 24
console.log(number)

let boolean = false
console.log(boolean)

let pruebaBoolean = true + 1
console.log(pruebaBoolean)






let age = 23
const NAME = 'Lucas'

console.log( 'Hola, me llamo ' + NAME + ' y tengo ' + age + ' años')
console.log(`Hola, me llamo ${NAME} y tengo ${age} años`) // Te facilita la escritura, todo dentro del string sin abrir y cerrar comillas todo el rato




let n = 10
for (let i = 0; i <=10; i++) {
    n += 5;
    console.log(n)
}