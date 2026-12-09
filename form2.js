const registerForm = document.querySelector(".registerForm");
const emailInput = document.querySelector(".emailInput");
const usernameInput = document.querySelector(".usernameInput");
const passwordInput = document.querySelector(".passwordInput");
const launchAnEvent = document.querySelector(".launchAnEvent");
const h1Tag = document.querySelector("h1");

const magicEvent = new CustomEvent("magic-event", {
  detail: { id: 1, username: "Luis", magicSymbol: "=>" },
  composed: true,
  cancelable: true,
  bubbles: true,
});

// registerForm.addEventListener("submit", (e) => {
//   console.log("NATIVE BEHAVIOUR");
//   e.preventDefault();
// });

registerForm.addEventListener("magic-event", (e) => {
  console.log("START");
  const { id, username, magicSymbol } = e.detail;
  console.log(
    `${magicSymbol} ${emailInput.value}, ${magicSymbol} ${usernameInput.value}, ${magicSymbol} ${passwordInput.value}`,
  );

  registerForm.addEventListener("submit", (e) => {
    console.log("A");
    e.preventDefault();

    h1Tag.addEventListener("unlock-inner-event", () => {
      console.log("Unlock");
      registerForm.addEventListener("inner-event", () => {
        console.count("Inner Event");
        alert("INNER EVENT");
      });
    });
  });

  // registerForm.requestSubmit();
});

launchAnEvent.addEventListener("mouseout", () => {
  registerForm.dispatchEvent(magicEvent);
  // innerFn();
});

function genericEventFn() {
  console.log("genericEventFn");
  h1Tag.dispatchEvent(
    new CustomEvent("magic-event", {
      detail: { id: 1, username: "Luis", magicSymbol: "=>" },
      composed: true,
      cancelable: true,
      bubbles: true,
    }),
  );

  return "Return genericEventFn";
}

function unlockEventFn() {
  console.log("unlockEventFn");
  h1Tag.dispatchEvent(
    new CustomEvent("unlock-inner-event", {
      detail: { id: 1, username: "Luis", magicSymbol: "=>" },
      composed: true,
      cancelable: true,
      bubbles: true,
    }),
  );

  return "Return unlockEventFn";
}

function innerFn() {
  console.log("innerFn");
  registerForm.dispatchEvent(
    new CustomEvent("inner-event", {
      detail: { id: 1, username: "Luis", magicSymbol: "=>" },
      composed: true,
      cancelable: true,
      bubbles: true,
    }),
  );

  return "Return innerFn";
}
