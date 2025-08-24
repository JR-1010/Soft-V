//captura el formulario usando su id "mi_formulario" para poder trabajar con el js
const form = document.getElementById("mi_formulario");
//captura el input de texto usando su id "mi_texto" para poder obtener lo que el usuario escriba
const input = document.getElementById("mi_texto");
//capturamos el parrafo donde mostraremos el resultado usando su id "resultado"
const resultado = document.getElementById("resultado");
//agregamos un "listener" al formulario que se activa cuando el usuario lo envía
form.addEventListener("submit", function(event) {
  //evita que el formulario recargue la página automáticamente al enviar
  event.preventDefault();
  //obtenemos el valor actual que el usuario escribio en el input
  const texto = input.value;
  //mostramos el valor capturado dentro del parrafo <p> con un mensaje
  resultado.textContent = "Texto ingresado: " + texto;
});
