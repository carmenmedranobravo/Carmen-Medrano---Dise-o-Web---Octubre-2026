/*
    == --> igual; compara el contenido
    === --> estricto igual; compara el tipo de dato
    !=
    !==
    >
    >=
    <
    <=
*/

// let nota = 7
// let age = 0
// if (nota >= 5) {
//     console.log("HAS APROBADO")
// } else {
//     console.log("TIENES QUE ESTUDIAR MÁS")
// }

// let goodboy = false
// if (goodboy == true) {
//     console.log("Papa Noel te va a traer muchos regalos :))")
// } else {
//     console.log("Te has ganado mucho carbon :((")
// }

// for (let i = 0; i < 100; i++) {
//     age++
//     console.log("Ha pasado un año ahora tienes " + age + " año")
//     if (age >= 18 && age <= 60) {
//         console.log("Eres mayor de edad")
//     } else if (age>=60){
//         console.log("Eres demasiado mayor")
//     } else{
//         console.log("Intentalo otro año")
//     }
// }




const MAYOR_EDAD = 18
let edad = prompt("Cuántos años tienes?");
let carnet = true

if (edad >= 18 && edad <= 80) {
    console.log("Eres mayor de edad y estás decente")
} else if (edad >= 80) {
    console.log("Eres demasiado mayor, apunto de decaer")
} else {
    console.log("Eres un bb")    
}

