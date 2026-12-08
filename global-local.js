let a = "A";

function createScopeFn() {
  let b = "B";
  console.log(a);

  return function createScopeFn2() {
    let c = "C";
    console.log(a, b, c);
  };
}

createScopeFn()();
