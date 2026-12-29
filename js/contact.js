const formulario = document.querySelector("#form-contacto");
const exito = document.querySelector("#exito");

// Muestra el aviso si el dato está mal y lo borra si está bien
function comprobar(id, valido, aviso) {
  document.querySelector("#error-" + id).textContent = valido ? "" : aviso;
  return valido;
}

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const nombre = document.querySelector("#nombre").value.trim();
  const email = document.querySelector("#email").value.trim();
  const motivo = document.querySelector("#motivo").value;
  const texto = document.querySelector("#texto").value.trim();
  const privacidad = document.querySelector("#privacidad").checked;
  const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const resultados = [
    comprobar("nombre", nombre !== "", "Escribe tu nombre."),
    comprobar("email", formatoEmail.test(email), "Escribe un email válido."),
    comprobar("motivo", motivo !== "", "Elige un motivo."),
    comprobar("texto", texto !== "", "Escribe un mensaje."),
    comprobar("privacidad", privacidad, "Debes aceptar la política de privacidad.")
  ];

  if (resultados.includes(false)) {
    exito.textContent = "";
  } else {
    exito.textContent = "¡Formulario correcto! Es una demostración: no se envía nada.";
    formulario.reset();
  }
});