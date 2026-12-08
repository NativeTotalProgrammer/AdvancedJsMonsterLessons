const users = [
  { id: 1, name: "A", age: 10 },
  { id: 2, name: "B", age: 20 },
  { id: 3, name: "C", age: 30 },
];

const greetingToUsers = users.map(
  ({ name, age }) => `Hello ${name} with age ${age}`,
);

console.log(greetingToUsers);
