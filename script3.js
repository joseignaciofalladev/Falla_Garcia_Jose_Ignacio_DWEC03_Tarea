const conteo = document.getElementById("conteo");
const boton = document.getElementById("boton");
const MAX_CLICKS = Number.MAX_SAFE_INTEGER;

let contador = Number(localStorage.getItem("contador")) || 0;
conteo.textContent = contador;

boton.addEventListener("click", () => {
  if (contador >= MAX_CLICKS) {
    alert("Ya no se pueden realizar más clicks");
    return;
  }
  contador++;
  localStorage.setItem("contador", contador);
  conteo.textContent = contador;
});