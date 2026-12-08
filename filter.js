const users = [
  { id: 1, name: "A", age: 31 },
  { id: 2, name: "B", age: 29 },
  { id: 3, name: "C", age: 35 },
  { id: 4, name: "D", age: 29 },
  { id: 5, name: "E", age: 37 },
];

const olderThanThirty = users.filter(({ age }) => age > 30);

console.log(olderThanThirtyFive);
