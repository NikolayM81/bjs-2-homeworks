"use strict";

/**
 * Решает квадратное уравнение вида a*x² + b*x + c = 0
 * @param {number} a - коэффициент при x²
 * @param {number} b - коэффициент при x
 * @param {number} c - свободный член
 * @returns {number[]} массив корней уравнения
 */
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