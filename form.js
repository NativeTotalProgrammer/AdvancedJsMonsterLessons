const registerForm = document.querySelector(".registerForm");
const emailInput = document.querySelector(".emailInput");
const usernameInput = document.querySelector(".usernameInput");
const passwordInput = document.querySelector(".passwordInput");
const launchAnEvent = document.querySelector(".launchAnEvent");

console.log(launchAnEvent);

const magicEvent = new CustomEvent("magic-event", {
  detail: { id: 1, username: "Luis" },
  composed: true,
  cancelable: true,
  bubbles: true,
});

// console.log(registerForm);
// console.log(emailInput);
// console.log(usernameInput);
// console.log(passwordInput);

launchAnEvent.addEventListener("mouseout", () => {
  registerForm.dispatchEvent(magicEvent);
});

// registerForm.dispatchEvent(magicEvent);

registerForm.addEventListener("magic-event", (e) => {
  // e.preventDefault();
  console.log("submit", e);

  console.log(emailInput.value, usernameInput.value, passwordInput.value);
});
