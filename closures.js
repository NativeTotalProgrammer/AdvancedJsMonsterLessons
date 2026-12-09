function oFn() {
  let num = 0;
  return function iFn() {
    console.log(num++);
  };
}

let t = oFn();
let s = oFn();

t();
t();
t();

s();
s();
s();
s();
s();
