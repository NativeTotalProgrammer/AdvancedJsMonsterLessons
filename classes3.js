"use strict";

class Article {
  #id;
  #title;

  constructor(id = "No id", title = "No title", wildCard = "No wild Card") {
    this.#id = id;
    this.#title = title;
    this._wildCard = wildCard;
  }

  get getId() {
    return this.#id;
  }

  get getTitle() {
    return this.#title;
  }
}

const a = new Article(1, "Peace and Love", "Power");

console.log(a);
console.log(a.getId);
console.log(a.getTitle);
console.log(a);
