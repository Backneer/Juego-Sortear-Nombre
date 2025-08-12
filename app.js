// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let listaNombres = [];
let parrafoNombres = document.getElementById("listaAmigos")

function agregarAmigo (){
    let inputNombre = document.getElementById("amigo").value
    
    if ((inputNombre != "") && (isNaN (inputNombre))) {
        listaNombres.push(inputNombre);
        console.log(listaNombres)
        parrafoNombres.innerHTML = listaNombres.join("<br>"); // Aca el join lo uso para poner una abajo del otro los nombres. Sirve para convertir un array en un solo string. Junta todos los elementos de un arreglo en un solo texto, separándolos con lo que tú indiques, en este caso como "br" que es enter en html
        amigo.value = ""; 
    }
    else {
        alert("Ingrese un nombre valido");
    }
}

function sortearAmigo(){
    let numero = Math.floor(Math.random()*listaNombres.length);
    let nombreElegido = document.getElementById("resultado")
    parrafoNombres.style.display = "none";
    nombreElegido.innerHTML = "el nombre elegido es: "+ listaNombres[numero];
}