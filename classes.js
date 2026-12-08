class Toyota {
  #year;
  #type;

  constructor(year = "0000", type = "type") {
    this.#year = year;
    this.#type = type;
  }

  get type() {
    return this.#type;
  }

  get year() {
    return this.#year;
  }

  generalInformation() {
    return `Information: ${this.#year} and ${this.#type}`;
  }
}

class Corolla extends Toyota {
  #color;
  constructor(year, type, color) {
    super(year, type);
    this.#color = color;
  }

  printInformation() {
    return `${this.year} ${this.type} ${this.#color}`;
  }
}

// const toyota = new Toyota("2000", "car");
const corolla = new Corolla("2024", "Hybrid Car", "White");

console.log(corolla.printInformation());
console.log(corolla.year);
// console.log(toyota);
// console.log(toyota.generalInformation());
// console.log(corolla);
// console.log(corolla._year);
// console.log(corolla._type);
// console.log(corolla);
// console.log(corolla._color);
// console.log(corolla.printInformation());
