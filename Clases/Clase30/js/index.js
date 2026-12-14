// objetos
let alumno = {
    nombre: 'Carmen',
    edad: '24',
    Saludar: (persona) => {
        console.log(`Hola, ${persona}. Me llamo ${alumno.nombre} y tengo ${alumno.edad} años.`)
    }
}

alumno.Saludar('Pedro')

// array
let carrito = [
/*0*/  { nombre: 'zapatillas', precio: 50, cantidad: 2 },
/*1*/   { nombre: 'pantalones', precio: 30, cantidad: 5 },
/*2*/    { nombre: 'camisetas', precio: 15, cantidad: 10 },
]



let count = 0
console.log(carrito[count.nombre])

document.getElementById('siguiente-producto').addEventListener('click', () => {
    count++
    console.log(carrito[count].nombre)
})

//date
let fecha = new Date()
console.log(`${fecha.getHours()}:${fecha.getHours()}`)

// RegExp
let patron = /@/
console.log(patron.test('carmenmedranobravo@alumnos.cei.es'))