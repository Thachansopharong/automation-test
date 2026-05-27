const subjects = ["salkorl", "korsol", "Pharong"];
const verbs = ["likes", "buys", "needs"];
const objects = ["coffee", "shoes", "phone"];

const getRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];

const sentence = `${getRandom(subjects)} ${getRandom(verbs)} ${getRandom(objects)}`;

console.log("Generated:", sentence);

output.randomSentence = sentence;