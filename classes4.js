"use strict";

class Article {
  #id;
  #title;

  constructor(id = "No id", title = "No title") {
    this.#id = id;
    this.#title = title;
  }

  get getId() {
    return this.#id;
  }

  get getTitle() {
    return this.#title;
  }
}

class News extends Article {
  #source;

  constructor(i, t, source = "No source") {
    super(i, t);
    this.#source = source;
  }

  get getSource() {
    return this.#source;
  }
}

const a = new Article(1, "Peace and Love");
const n = new News(2, "Energy", "Power");

console.log(a);
console.log(a.getId);
console.log(a.getTitle);
console.log(a);
console.log("=======");
console.log(n);
console.log(n.getSource);
