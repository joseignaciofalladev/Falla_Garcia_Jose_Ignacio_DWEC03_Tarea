function comprimir(cadena) {
  if (/\d/.test(cadena)) {
    throw new Error("no debe contener numeros");
  }
  cadena = cadena.replace(/ /g, "?");

  let resultado = "";
  let contador = 1;

  for (let i = 0; i < cadena.length; i++) {
    let actual = cadena[i];
    let siguiente = cadena[i + 1];

    if (actual === siguiente) {
      contador++;

    } else {
      resultado += (contador > 1 ? contador : "") + actual;
      contador = 1;
    }
  }

  return resultado;
}

function descomprimir(cadena) {
  let resultado = "";

  for (let i = 0; i < cadena.length; i++) {
    let actual = cadena[i];

    if (/\d/.test(actual)) {
      let num = "";
      while (/\d/.test(cadena[i])) {
        num += cadena[i];
        i++;

      }
      
      resultado += cadena[i].repeat(parseInt(num));
    } else {
      resultado += actual;
    }
  }

  return resultado.replace(/\?/g, " ");
}

document.getElementById("botoncom").addEventListener("click", () => {
  const input = document.getElementById("inputText").value;
  const mostrar = document.getElementById("mostrar");

  try {
    const comprimido = comprimir(input);
    mostrar.textContent = "cadena comprimida: " + comprimido;
    mostrar.classList.remove("error");
  } catch (err) {
    mostrar.textContent = err.message;
    mostrar.classList.add("error");
  }
});

document.getElementById("botondes").addEventListener("click", () => {
  const input = document.getElementById("inputText").value;
  const mostrar = document.getElementById("mostrar");

  try {
    const descomprimido = descomprimir(input);
    mostrar.textContent = "cadena descomprimida: " + descomprimido;
    mostrar.classList.remove("error");
  } catch (err) {
    mostrar.textContent = err.message;
    mostrar.classList.add("error");
  }
});