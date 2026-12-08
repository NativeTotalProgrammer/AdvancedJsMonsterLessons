"use strict";

function aFn(r) {
  console.log(this);
  return function bFn(s) {
    console.log(this);
    return function cFn(t) {
      console.log(this);
      return r * s * t;
    };
  };
}

let a = aFn(1);
let b = a(2);
let c = b(3);

console.log(a);
console.log(b);
console.log(c);
