const createSquare = document.querySelector(".createSquare");
const divSquares = document.querySelector(".squares");
let count = 0;

// 1. Creamos la función con nombre
function handleAddBox() {
  count++;
  const box = document.createElement("div");
  box.classList.add("box");
  box.textContent = `Box ${count}`;
  divSquares.append(box);

  // 2. Ejemplo: Al llegar a 5 cuadros, apagamos el escucha
  if (count === 5) {
    createSquare.removeEventListener("click", handleAddBox);
    createSquare.textContent = "Límite alcanzado";
  }
}

// 3. Pasamos la referencia de la función (sin paréntesis)
createSquare.addEventListener("click", handleAddBox);

console.log(createSquare);
