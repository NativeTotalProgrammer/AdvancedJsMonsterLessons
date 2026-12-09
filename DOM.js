const myTitle = document.querySelector("h1");

setTimeout(() => {
  myTitle.textContent = "I am ready";

  const h2 = document.createElement("h2");
  h2.setAttribute("class", "titleOne");
  h2.classList.add("titleTwo");
  h2.textContent = "This h2 was created by Js";

  document.body.append(h2);
}, 2000);

myTitle.textContent = "Peace and Love";

console.log(myTitle.textContent);

function removeClass(className = "") {
  const h2 = document.querySelector("h2");
  if (!h2) return;

  h2.classList.remove(className);

  // If no classes remain, remove the empty class attribute completely
  if (h2.classList.length === 0) {
    h2.removeAttribute("class");
  }
}

setTimeout(() => {
  removeClass("titleOne");
  // h2.removeAttribute("class");
}, 5000);

setTimeout(() => {
  removeClass("titleTwo");
}, 7000);
