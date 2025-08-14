let numeroSecreto;
let intentos;
let listaNumerosSorteados=[];
let numeroMaximo=10;
let numeroMinimo=1;

function verificarIntento(){
    let numeroDeUsuario= parseInt(document.getElementById('valorUsuario').value);
    if(numeroDeUsuario === numeroSecreto){
        asignarTextoElemento('p',`Acertaste el numero en ${intentos}${intentos==1? ' intento': ' intentos'}`);    
        document.getElementById('reiniciar').removeAttribute('disabled');
    }
    else{
        if(numeroDeUsuario>numeroSecreto){
            asignarTextoElemento('p','El numero secreto es menor');
        }
        else{
            asignarTextoElemento('p','El numero secreto es mayor');
        }
        intentos++;
        limpiarcaja();
    }
    return;
}

function asignarTextoElemento(elemento, texto){
    let elementoHTML= document.querySelector(elemento);
    elementoHTML.innerHTML=texto;
}

function generaNumeroSecreto(){
    let numeroAleatorio=Math.floor(Math.random()*numeroMaximo)+numeroMinimo;
    if(listaNumerosSorteados.includes(numeroAleatorio)){
        return generaNumeroSecreto();
    }
    else{
        listaNumerosSorteados.push(numeroAleatorio);
        return numeroAleatorio;
    }
}

function limpiarcaja(){
    let valorCaja=document.querySelector('#valorUsuario');
    valorCaja.value='';
}

function reiniciarJuego(){
    //limpiar caja
    limpiarcaja();
    //indicar mensaje de inicio
    condicionesIniciales();
    //deshabilitar el boton de nuevo juego
    document.getElementById('reiniciar').setAttribute('disabled',true);
}

function condicionesIniciales(){
    asignarTextoElemento('h1','Juego del numero secreto');
    asignarTextoElemento('p',`Escoje un numero del ${numeroMinimo} al ${numeroMaximo}`);
    numeroSecreto= generaNumeroSecreto();
    intentos=1;
}

condicionesIniciales();



