//document.getElementById("numeroActual").innerHTML

let texto = document.querySelector('#numeroActual');// se antepone # cuando se busca por id
let buttonA = document.querySelector('#botonAumentar');
let buttonD = document.querySelector('#botonDisminuir');


let contador = 0;

buttonA.addEventListener("click", function(){
    contador ++;
    texto.innerHTML = contador;
    if (contador === 10){
    document.getElementById('texto').style.color="blue"
}
});

buttonD.addEventListener("click", function(){
    contador --;
    texto.innerHTML = contador;
    if (contador === 10){
    document.getElementById('texto').style.color="blue"
}
});


