// threes.js
let count = 0;

for (let i = 1; i <= 100; i++) {
  if (i % 3 === 0) {
    count++;
  }
}

console.log(`There are ${count} numbers from 1 to 100 that divide by 3 with nothing left over.`);