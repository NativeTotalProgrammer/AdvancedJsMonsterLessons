const arr = [
  { id: 1, user: "A" },
  { id: 2, user: "B" },
  { id: 3, user: "C" },
  { id: 4, user: "D" },
  { id: 5, user: "E" },
];

// const newArr = arr.map((a, b, c, d) => {
//   return { ...a, company: "Google" };
// });

const newArr = arr.map((a) => ({ ...a, company: "Google" }));

console.log(newArr);
