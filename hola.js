console.log("¡Hola, mundo!");

//Variables
let nombre = "Ana";
let edad = 21;
let peso = 70.20;

console.log(nombre,edad,peso);

let texto = "Esta es una cadena";
let numero = 42;
let booleano = true;
let arreglo = [1, 2, 3];
// JSON --> Javascript Object Notation
let objeto = {nombre: "Juan", edad: 30};

// Funciones
function suma(a, b){
    return a + b;
}

let resultado = suma(7,9);
console.log("El resultado de la suma de 7 y 9 es: ",resultado);

let multiplicar = (a, b) => a * b;
function mult (a,b){
    return a * b;
}
console.log(suma(5,3));
console.log(multiplicar(4,2));
console.log(mult(4,2));

// Condicionales
let temperatura = 23;
if(temperatura > 30){
    console.log("Hace calor");
}else if(temperatura < 10){
    console.log("Hace frío");
}else{
    console.log("Temperatura templada");
}

// Bucles o ciclos
for (let i = 0; i<5; i++){
    console.log(i, " Debo poner atención en clase");
}

const frutas = ["manzana","cereza","mango","platano","papaya"];
frutas.forEach(fruta => console.log(fruta));

// Manipulación del DOM (Document Object Model)

document.getElementById("miBoton").addEventListener("click",function(){
    document.getElementById("miTexto").textContent = "¡Botón clickeado!";
});