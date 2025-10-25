let estadoLicuadora = "apagada";
let botonLicuadora = document.getElementById("blender-button");
let licuadora = document.getElementById("blender");
let sonidoLicuadora = document.getElementById("blender-sound");
let sonidoBoton = document.getElementById("boton-sound");

botonLicuadora.addEventListener("click", () => {
  if (estadoLicuadora === "apagada") {
    encenderLicuadora();
  } else {
    apagarLicuadora();
  }
});

function encenderLicuadora() {
  estadoLicuadora = "encendida";
  licuadora.classList.add("active");
  document.body.classList.add("active");

  // 🔊 primero suena el botón
  if (sonidoBoton) {
    sonidoBoton.currentTime = 0;
    sonidoBoton.play();
  }

  // 🌀 luego arranca el sonido de la licuadora
  if (sonidoLicuadora) {
    sonidoLicuadora.currentTime = 0;
    sonidoLicuadora.volume = 1.0;
    sonidoLicuadora.play();
  }
}

function apagarLicuadora() {
  estadoLicuadora = "apagada";
  licuadora.classList.remove("active");
  document.body.classList.remove("active");

  // 🔊 primero suena el botón
  if (sonidoBoton) {
    sonidoBoton.currentTime = 0;
    sonidoBoton.play();
  }

  // 🛑 luego se detiene la licuadora
  if (sonidoLicuadora) {
    sonidoLicuadora.pause();
    sonidoLicuadora.currentTime = 0;
  }
}
