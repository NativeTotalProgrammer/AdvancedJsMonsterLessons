const registerForm = document.querySelector(".registerForm");
const emailInput = document.querySelector(".emailInput");
const usernameInput = document.querySelector(".usernameInput");
const passwordInput = document.querySelector(".passwordInput");

registerForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const errorsArr = document.querySelectorAll("form div span.error-msg");

  console.log("A", document.querySelectorAll("form div span.error-msg"));

  errorsArr.forEach((er) => {
    console.log("B", document.querySelectorAll("form div span.error-msg"));

    er.remove();
    console.log("C", document.querySelectorAll("form div span.error-msg"));
  });

  console.log("D", document.querySelectorAll("form div span.error-msg"));

  let arr = registerForm.querySelectorAll("form.registerForm input");
  for (let t of arr) {
    console.log("E", document.querySelectorAll("form div span.error-msg"));

    console.log("F", document.querySelectorAll("form div span.error-msg"));

    checkValues(t);

    console.log("G", document.querySelectorAll("form div span.error-msg"));
  }

  console.log("H", document.querySelectorAll("form div span.error-msg"));
});

function checkValues(inputElement) {
  console.log(
    "fn starts",
    document.querySelectorAll("form div span.error-msg"),
  );
  let msg;
  if (inputElement.value.trim() === "") {
    msg = `${inputElement.placeholder} is empty`;
    const errorMsgSpan = document.createElement("span");
    errorMsgSpan.classList.add("error-msg");
    errorMsgSpan.textContent = msg;
    inputElement.parentNode.appendChild(errorMsgSpan);
  }
  console.log("fn ends", document.querySelectorAll("form div span.error-msg"));
}
