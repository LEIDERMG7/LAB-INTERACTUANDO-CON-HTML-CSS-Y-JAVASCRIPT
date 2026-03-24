const pantalla = document.getElementById("contador");
const btnRestar = document.getElementById("btnRestar");
const btnSumar = document.getElementById("btnSumar");   

let contador = 0;

function actualizarColor() {
    if (contador >= 10) {
        pantalla.style.color = "red";
    } else {
        pantalla.style.color = "black";
    }
}

function incrementar() {
    contador = contador + 1;
    pantalla.innerText = contador;
    actualizarColor();
}

function decrementar() {
    contador = contador - 1;
    pantalla.innerText = contador;
    actualizarColor();
}