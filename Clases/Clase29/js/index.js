function Saludar(){
    console.log("hola que tal")
}

Saludar()


function Sumar(){ // las funcionees que se declaran dentro de una función solo se utilizan dentro de esa función
    let n1 = 2
    let n2= 5
    let suma=n1+n2
    return suma // para sacar un valor de esa función
}

console.log("El resultado de la suma es: "+ Sumar());


function Multiplicar(a,b){ // a y b, son variables que se declaran dentro de la función y solo se utilizan en esa función
    let resultado = a * b
    return resultado
}
console.log("El resultado de la multipliación es: " + Multiplicar(10,10));

function SaludarNombre(nombre, edad, estudios){
    console.log("Hola, " + nombre + " tienes " + edad + " años y estudias " + estudios)
}

SaludarNombre("Carmen", 24, "Web")




function nombrada(n, a){
    let mensaje
    if(n=="Pedro" || n=="pedro" || n=="PEDRO"){
        mensaje = "Eres el profesor"
    } else if(n=="Carmen" || n=="carmen" || n=="CARMEN"){
        mensaje= "Eres el alumno estrella"
    } else {
        mensaje = "No caes bien"
    }
    console.log(`Tu nombre es ${n}, y tienes ${a} años. ${mensaje}`)
}

nombrada("Carmen", 24)



let saludar = nombre => console.log('Hola, ' + nombre)
saludar('Pedro')