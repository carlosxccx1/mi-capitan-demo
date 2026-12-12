"use strict";
document.querySelector("#form-reserva-demo").addEventListener("submit",event=>{
 event.preventDefault();
 document.querySelector("#aviso-reserva-demo").hidden=false;
});