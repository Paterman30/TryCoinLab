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

// Retos antiestafa
const retos = [
  { situacion: "Un correo de tu monedero te pide la frase semilla para verificar la cuenta.", correcta: "Rechazar", explicacion: "Quien tiene tu frase semilla controla tus monedas. No la compartas." },
  { situacion: "Alguien de «soporte» te escribe por chat y te pide tu clave privada.", correcta: "Rechazar", explicacion: "Un soporte legítimo nunca necesita tu clave privada." },
  { situacion: "Te prometen devolverte el doble de las monedas que envíes.", correcta: "Rechazar", explicacion: "Es una estafa: envías y no recibes nada." },
  { situacion: "Pegas una dirección y no coincide con la que habías copiado.", correcta: "Rechazar", explicacion: "Un programa malicioso puede cambiarla. Revísala antes de enviar." },
  { situacion: "Un enlace lleva a una web con un nombre casi igual al de tu monedero.", correcta: "Rechazar", explicacion: "Imitan webs reales para robar datos. Comprueba la dirección." }
];

const zonaRetos = document.querySelector("#zona-retos");
const marcador = document.createElement("p");
let puntos = 0;
marcador.textContent = "Puntuación: 0 de " + retos.length;
zonaRetos.before(marcador);
zonaRetos.className = "rejilla";

retos.forEach((reto) => {
  const tarjeta = document.createElement("article");
  tarjeta.className = "tarjeta";
  const situacion = document.createElement("p");
  situacion.textContent = reto.situacion;
  const resultado = document.createElement("p");
  tarjeta.append(situacion);

  ["Aceptar", "Rechazar"].forEach((opcion) => {
    const boton = document.createElement("button");
    boton.className = "boton boton-secundario";
    boton.textContent = opcion;
    boton.addEventListener("click", () => {
      if (opcion === reto.correcta) {
        puntos = puntos + 1;
        resultado.className = "exito";
        resultado.textContent = "¡Correcto! " + reto.explicacion;
      } else {
        resultado.className = "error";
        resultado.textContent = "Cuidado. " + reto.explicacion;
      }
      marcador.textContent = "Puntuación: " + puntos + " de " + retos.length;
      tarjeta.querySelectorAll("button").forEach((b) => (b.disabled = true));
    });
    tarjeta.append(boton);
  });

  tarjeta.append(resultado);
  zonaRetos.append(tarjeta);
});