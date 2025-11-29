function reverseString(str) {
    return str.split('').reverse().join('');
};


function countCharacters(str) {
    return str.length;
};

function capitalizeWords(sentence) {
    return sentence.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
};




function findMax(arr) {
    return Math.max(...arr);
};

function findMin(arr) {
    return Math.min(...arr);
};


function sumArray(arr) {
    return arr.reduce((sum, num) => sum + num, 0);
};


function filterArray(arr, conditionFunc) {
    return arr.filter(conditionFunc);
};




function factorial(n) {
    if (n === 0 || n === 1) return 1;
    return n * factorial(n - 1);
};


function isPrime(n) {
    if (n < 2) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }
    return true;
};


function fibonacci(n) {
    let seq = [0, 1];
    for (let i = 2; i < n; i++) {
        seq.push(seq[i - 1] + seq[i - 2]);
    }
    return seq.slice(0, n);
};



console.log(reverseString("hello"));         
console.log(countCharacters("hello"));       
console.log(capitalizeWords("hello world")); 

console.log(findMax([1,5,3]));               
console.log(findMin([1,5,3]));               
console.log(sumArray([1,2,3,4]));            
console.log(filterArray([1,5,8,2], n => n >= 5)); 

console.log(factorial(5));                   
console.log(isPrime(7));                     
console.log(fibonacci(7));                   
