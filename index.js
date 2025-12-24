// String Manipulation Functions:
// 1. Reverse a String
// We split the string into an array of characters, reverse the array, and join it back.
function reverseString(str) {
    return str.split('').reverse().join('');
}

// 2. Count Characters
// Simply returns the length property of the string.
function countCharacters(str) {
    return str.length;
}

// 3. Capitalize Words
// We split the sentence into words, map over them to capitalize the first letter,
// and join them back together.
function capitalizeWords(sentence) {
    return sentence
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
}

// --- Testing String Functions ---
console.log(reverseString("hello")); // Output: olleh
console.log(countCharacters("hello world")); // Output: 11
console.log(capitalizeWords("hello world from javascript")); // Output: Hello World From Javascript

// Array Functions:
// 1. Find Maximum and Minimum
function findMax(arr) {
    // The ... (spread operator) expands the array into individual arguments
    return Math.max(...arr);
}

function findMin(arr) {
    return Math.min(...arr);
}

// 2. Sum of Array
// We use .reduce() to accumulate the sum of all numbers.
function sumArray(arr) {
    return arr.reduce((accumulator, currentValue) => accumulator + currentValue, 0);
}

// 3. Filter Array
// This function takes an array and a "condition" function.
// It returns a new array where the condition is true.
function filterArray(arr, conditionFn) {
    return arr.filter(conditionFn);
}

// --- Testing Array Functions ---
const numbers = [5, 12, 8, 130, 44];

console.log(`Max: ${findMax(numbers)}`); // Output: 130
console.log(`Min: ${findMin(numbers)}`); // Output: 5
console.log(`Sum: ${sumArray(numbers)}`); // Output: 199

// Example condition: Get numbers greater than 10
const bigNumbers = filterArray(numbers, (num) => num > 10);
console.log(bigNumbers); // Output: [12, 130, 44]

// Mathematical Functions:
// 1. Factorial
// Example: 5! = 5 * 4 * 3 * 2 * 1 = 120
function factorial(n) {
    if (n === 0 || n === 1) return 1;
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}

// 2. Prime Number Check
// A prime number is only divisible by 1 and itself.
// We loop from 2 up to the square root of the number to check for divisors.
function isPrime(num) {
    if (num <= 1) return false; // 0 and 1 are not prime
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false; // If divisible, it's not prime
    }
    return true;
}

// 3. Fibonacci Sequence
// Generates the sequence where the next number is the sum of the previous two.
// Sequence: 0, 1, 1, 2, 3, 5, 8, 13...
function generateFibonacci(terms) {
    if (terms <= 0) return [];
    if (terms === 1) return [0];
    
    const sequence = [0, 1];
    
    // We start loop at 2 because we already have the first two terms (0 and 1)
    for (let i = 2; i < terms; i++) {
        const nextNumber = sequence[i - 1] + sequence[i - 2];
        sequence.push(nextNumber);
    }
    
    return sequence;
}

// --- Testing Math Functions ---
console.log(`Factorial of 5: ${factorial(5)}`); // Output: 120
console.log(`Is 7 prime? ${isPrime(7)}`); // Output: true
console.log(`Is 10 prime? ${isPrime(10)}`); // Output: false
console.log(`Fibonacci (8 terms): ${generateFibonacci(8)}`); // Output: [0, 1, 1, 2, 3, 5, 8, 13]