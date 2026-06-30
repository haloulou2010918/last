function reverseString(str) {
  return str.split('').reverse().join('');
}
function countCharacters(str) {
  return str.length;
}
function capitalizeWords(sentence) {
  return sentence
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}
function findMax(arr) {
  return Math.max(...arr);
}
function findMin(arr) {
  return Math.min(...arr);
}
function sumArray(arr) {
  return arr.reduce((total, num) => total + num, 0);
}
function filterArray(arr, conditionFn) {
  return arr.filter(conditionFn);
}
function factorial(n) {
  if (n < 0) return undefined;
  if (n === 0 || n === 1) return 1;
  return n * factorial(n - 1);
}
function isPrime(n) {
  if (n < 2) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }
  return true;
}
function fibonacci(terms) {
  const sequence = [];
  for (let i = 0; i < terms; i++) {
    if (i === 0) sequence.push(0);
    else if (i === 1) sequence.push(1);
    else sequence.push(sequence[i - 1] + sequence[i - 2]);
  }
  return sequence;
}