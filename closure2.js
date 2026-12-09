const keyWord = () => {
  const magicWord = "Peace and Love";
  return () => magicWord;
};

const c = keyWord();

console.log(c);
console.dir(c);
