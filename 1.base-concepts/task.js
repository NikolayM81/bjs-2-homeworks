"use strict";

function solveEquation(a, b, c) {

  const d = b ** 2 - 4 * a * c;

  if (d < 0) {
    return [];
  }
  if (d === 0) {
    return [-b / (2 * a)];
  }
  const sqrtD = Math.sqrt(d);
  return [
    (-b + sqrtD) / (2 * a),
    (-b - sqrtD) / (2 * a)
  ];
}
console.log(solveEquation(1, -3, 2));  
console.log(solveEquation(1, 2, 1));   
console.log(solveEquation(1, 0, 5));   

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
