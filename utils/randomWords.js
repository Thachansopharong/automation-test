const generateReadableWord = () => {
  const vowels = "aeiou";
  const consonants = "bcdfghjklmnpqrstvwxyz";

  const length = Math.floor(Math.random() * 5) + 4;

  let word = "";

  for (let i = 0; i < length; i++) {
    const chars = i % 2 === 0 ? consonants : vowels;
    word += chars[Math.floor(Math.random() * chars.length)];
  }

  return word;
};

output.word = generateReadableWord();





