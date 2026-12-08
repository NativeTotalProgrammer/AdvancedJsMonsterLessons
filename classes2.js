class Toyota {
  #year;
  #type;

  constructor(year = "0000", type = "type") {
    this.#year = year;
    this.#type = type;
  }

  get typeGet() {
    return this.#type;
  }

  get yearGet() {
    return this.#year;
  }

  generalInformation() {
    return `Information: ${this.typeGet} and ${this.yearGet}`;
  }
}

class Corolla extends Toyota {
  #color;
  constructor(year, type, color = "No Color") {
    super(year, type);
    this.#color = color;
  }

  printInformation() {
    return `${super.generalInformation()} ${this.#color}`;
  }
}

const t = new Toyota();

console.log(t.yearGet);

const corolla = new Corolla("2024", "Hybrid Car", "White");

console.log("=>");
console.log(corolla.printInformation());
console.log(corolla.typeGet);
console.log(corolla.yearGet);
