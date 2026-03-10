// MOSTRAR CONTENIDO EXTRA
function mostrarExtra(nombre){ // muestra contenido adicional
const pagina=document.getElementById("pagina-principal");
const pantalla=document.getElementById("pantalla-extra");
const contenido=document.getElementById("contenido-extra");
const plantilla=document.getElementById("tpl-"+nombre);

if(!plantilla){alert("No se encontró el contenido");return;}

contenido.innerHTML=plantilla.innerHTML; // copiar contenido
pagina.style.display="none"; // ocultar página principal
pantalla.style.display="block"; // mostrar pantalla extra
window.scrollTo(0,0); // ir arriba
controlarAudios(); // activar control de audios
}


// BOTÓN VOLVER
function volver(){ // regresar a la página principal
const audios=document.querySelectorAll("audio");
audios.forEach(a=>{a.pause();a.currentTime=0;}); // detener audios
document.getElementById("pantalla-extra").style.display="none";
document.getElementById("pagina-principal").style.display="block";
window.scrollTo(0,0);
}


// PREGUNTAS
function responder(boton,correcta){ // verificar respuesta
let card=boton.parentElement;
let resultado=card.querySelector(".resultado");
if(correcta){resultado.innerHTML="✅ Correcto";resultado.style.color="green";}
else{resultado.innerHTML="❌ Intenta otra vez";resultado.style.color="red";}
}


// ADIVINANZAS
function mostrarRespuesta(boton){ // mostrar u ocultar respuesta
let respuesta=boton.nextElementSibling;
respuesta.style.display=respuesta.style.display==="block"?"none":"block";
}


// CONTROLAR AUDIOS
function controlarAudios(){ // evitar que varios audios se reproduzcan
const audios=document.querySelectorAll(".musica");
audios.forEach(audio=>{
audio.addEventListener("play",()=>{
audios.forEach(a=>{if(a!==audio){a.pause();a.currentTime=0;}});
});
});
}