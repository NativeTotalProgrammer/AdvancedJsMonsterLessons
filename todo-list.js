const formTodo = document.querySelector(".formTodo");
const inputAddTodo = document.querySelector(".inputAddTodo");
const divTodos = document.querySelector(".divTodos");

formTodo.addEventListener("submit", (e) => {
  e.preventDefault();

  const taskText = inputAddTodo.value.trim();

  if (!taskText) return;

  const todo = document.createElement("p");
  todo.classList.add("todo-style");
  todo.textContent = taskText;
  divTodos.append(todo);
  inputAddTodo.value = "";

  todo.addEventListener("click", () => {
    todo.remove();
  });
});

// console.log(inputAddTodo.value);

// if (inputAddTodo.value) {
//   todosArr.push({
//     id: ++idx,
//     task: inputAddTodo.value,
//   });
// }

// console.log(todosArr);

// const htmlTodos = todosArr.map((todo) => {
//   console.log(todo);
//   const p = document.createElement("p");
//   p.textContent = todo.task;
//   return { ...todo, task: todo.task };
// });

// console.log(htmlTodos);

// const template = `<p>Hello</p>`;

// divTodos.innerHTML = htmlTodos;
