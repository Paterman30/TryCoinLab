let saldo = 1;

const formulario = document.querySelector("#form-envio");
const textoSaldo = document.querySelector("#saldo");
const mensaje = document.querySelector("#mensaje");
const historial = document.querySelector("#historial");

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const direccion = document.querySelector("#direccion").value.trim();
  const texto = document.querySelector("#cantidad").value.replace(",", ".");
  const cantidad = Number(texto);

  if (direccion === "") {
    mensaje.textContent = "Escribe una dirección ficticia.";
  } else if (Number.isNaN(cantidad) || cantidad <= 0) {
    mensaje.textContent = "La cantidad debe ser un número mayor que 0.";
  } else if (cantidad > saldo) {
    mensaje.textContent = "No tienes saldo suficiente.";
  } else {
    saldo = Number((saldo - cantidad).toFixed(8));
    textoSaldo.textContent = saldo;

    const linea = document.createElement("li");
    linea.textContent = "Enviado " + cantidad + " a " + direccion;
    historial.append(linea);

    mensaje.textContent = "Envío simulado correcto.";
    formulario.reset();
  }
});

document.querySelector("#reiniciar").addEventListener("click", () => {
  saldo = 1;
  textoSaldo.textContent = saldo;
  historial.textContent = "";
  mensaje.textContent = "";
  formulario.reset();
});