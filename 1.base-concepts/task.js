"use strict";

function calculateTotalMortgage(percent, contribution, amount, countMonths) {
  const P = percent / 100 / 12;

  const S = amount - contribution;

  if (S <= 0) {
    return 0;
  }

  if (P === 0) {
    return Math.round(S / countMonths * countMonths * 100) / 100; 
  }

  const payment = S * (P + P / (Math.pow(1 + P, countMonths) - 1));

  const total = payment * countMonths;

  return Math.round(total * 100) / 100;
}

console.log(calculateTotalMortgage(10, 0, 50000, 12));    // 52749.53
console.log(calculateTotalMortgage(10, 1000, 50000, 12)); // 51694.54
console.log(calculateTotalMortgage(10, 0, 20000, 24));    // 22149.56
console.log(calculateTotalMortgage(10, 1000, 20000, 24)); // 21042.09
console.log(calculateTotalMortgage(10, 20000, 20000, 24)); // 0
console.log(calculateTotalMortgage(10, 0, 10000, 36));    // 11616.19
console.log(calculateTotalMortgage(15, 0, 10000, 36));    // 12479.52
