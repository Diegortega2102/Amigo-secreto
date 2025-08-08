const inputAmigo = document.getElementById ("amigo");
const listaAmigos = [];
const ulListaAmigos = document.getElementById ("listaAmigos");
const ulResultado = document.getElementById ("resultado");

function agregarAmigo() {
   
    //console.log("hola")
    listaAmigos.push(inputAmigo.value);
    console.log(listaAmigos);
    ulListaAmigos.innerHTML += `<li>${inputAmigo.value}</li>`
};

function sortearAmigo() {
    const random = Math.floor(Math.random() * listaAmigos.length);
    const amigoSecreto = listaAmigos[random];
    ulResultado.innerHTML = `<li>El amigo secreto es : ${amigoSecreto}</li>`;
}
