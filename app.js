// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
// 1. Declarar un array para almacenar los amigos
let amigos = [];

// 2. Función para agregar amigos
function agregarAmigo() {
  // Capturar el valor del campo de entrada
  let input = document.getElementById("amigo");
  let nombre = input.value.trim();

  // Validar la entrada
  if (nombre === "") {
    alert("Por favor, inserte un nombre.");
    return;
  }

  // Actualizar el array de amigos
  amigos.push(nombre);

  // Actualizar la lista en pantalla
  mostrarLista();

  // Limpiar el campo de entrada
  input.value = "";
  input.focus();
}

// 3. Función para mostrar la lista de amigos en pantalla
function mostrarLista() {
  // Obtener el elemento de la lista
  let lista = document.getElementById("listaAmigos");

  // Limpiar la lista existente
  lista.innerHTML = "";

  // Recorrer el array de amigos
  for (let i = 0; i < amigos.length; i++) {
    // Crear un nuevo elemento <li>
    let li = document.createElement("li");
    li.textContent = amigos[i];

    // Agregar el elemento <li> a la lista
    lista.appendChild(li);
  }
}

// 4. Función para sortear un amigo secreto
function sortearAmigo() {
  // Validar que haya amigos disponibles
  if (amigos.length === 0) {
    alert("Agrega al menos un nombre antes de sortear.");
    return;
  }

  // Generar un índice aleatorio
  let indiceAleatorio = Math.floor(Math.random() * amigos.length);

  // Obtener el nombre sorteado
  let amigoSorteado = amigos[indiceAleatorio];

  // Mostrar el resultado en la lista de resultado
  let resultado = document.getElementById("resultado");
  resultado.innerHTML = `<li>🎉 El amigo secreto es: <strong>${amigoSorteado}</strong> 🎉</li>`;
}

