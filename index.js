// find same index count in three dimension array
const array = [
  [
    ["apple", "banana", "orange"],
    ["apple", "cherry", "dog"],
  ],
  [
    ["red", "blue", "green"],
    ["green", "yellow"],
  ],
];

array.forEach((block, index) => {
  if (block.length === 2) {
    const [first, second] = block;
    const common = first.filter((item) => second.includes(item));
    console.log(`Block ${index} : common string ${common.length}`, common);
  }
});

// sorting two number without using any extra variable

let a = 10;
let b = 20;

console.log("before sorting value of a is", a);
console.log("before sorting value of b is", b);

a = a + b; // a = 10 + 20 = 30
b = a - b; // b = 10 - 20 = 10
a = a - b; // a = 30 - 10 = 20

console.log("After sorting value of a is", a);
console.log("After sorting value of b is", b);

// sorting two number with using extra third variable

let c = 10;
let d = 20;
console.log("before sorting value of c is", c);
console.log("before sorting value of d is", d);

let temp; // this is extra variable

temp = c; // temp =  10
c = d; //  c = 20
d = temp; // d = 10

console.log("After sorting value of c is", c);
console.log("After sorting value of d is", d);

// print table

let table = 4;

for (let i = 1; i <= 10; i++) {
  let result = table * i;
  console.log(`${table} x ${i} =`, result);
}

//  string reverse

let string = "Owais";
let reverseString = string.split("").reverse().join("");
console.log("Reverse string is : ", reverseString);

// find max in array

let array1 = [1, 2, 3, 4, 56];
let result = Math.max(...array1);
// let result = Math.max.apply(null, array1);    // both gives same result
console.log("maximum no in given array is", result);

// find even and odd no in array and count

let evenOddArray = [1, 2, 3, 4, 5, 6, 7];
let evenCount = 0;
let oddCount = 0;
evenOddArray.forEach((item) => {
  if (item % 2 === 0) {
    evenCount++;
  } else {
    oddCount++;
  }
});
console.log("Total Even no is", evenCount);
console.log("total odd no is", oddCount);

// simple calculator

let num1 = 4;
let num2 = 2;

let sum = num1 + num2;
let sub = num1 - num2;
let mul = num1 * num2;
let divide = num1 / num2;

console.log("The sum of two no is", sum);
console.log("The sub of two no is", sub);
console.log("The multiplication of two no is", mul);
console.log("The division of two no is", divide);

// Ek array diya gaya hai [1, 2, 3, 4, 5], iska sum find karo.

let sumArray = [1, 2, 3, 4, 5];

function sumValue(a, b) {
  return a + b;
}
const resultSum = sumArray.reduce(sumValue);
console.log("Sum of the given Array is", resultSum);

// Ek function banao jo check kare ke given string palindrome hai ya nahi.

function palindrome(name) {
  let reverseName = name.split("").reverse().join("");

  let palindromeCheck = reverseName === name;
  console.log("palindromeName", palindromeCheck);
}

palindrome("mam");

// Ek array [1,2,3,4,5,6,7,8,9] me se sirf prime numbers nikal kar new array banao.

let arrayFindPrimeNo = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
];

let newPrimeNoArray = arrayFindPrimeNo.filter((num) => {
  if (num < 2) return false; // 1 aur negative numbers prime nahi hote
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false; // divisible by something → not prime
  }
  return true; // agar kisi se divide nahi hua → prime
});

console.log("prime no in given array is : ", newPrimeNoArray);

// Ek object diya gaya hai Iske sare keys aur values print karo.

let person = { name: "Owais Ali", age: 21, city: "Karachi" };

for (const key in person) {
  console.log(key + ":", person[key]);
}

// Ek array me given numbers ko ascending aur descending order me sort karo.

let numberArray = [1, 2, 3, 4, 5, 6, 10, 12, 50, 16, 100, 45];
let assendingArray = numberArray.sort((a, b) => a - b);
console.log("assending sort", assendingArray);
let dessendingArray = numberArray.sort((a, b) => b - a);
console.log("dessending sort", dessendingArray);

// string sort
let stringArray = ["ali", "owais", "uzair", "bilal"];
let assArray = stringArray.sort();
console.log("string ass array", assArray);

let desArray = stringArray.sort().reverse();
console.log("string ass array", desArray);

//Ek string "JavaScript is fun" me kitne vowels hain count karo.

let vowelString = "JavaScript is fun";
let count = 0;

for (let i = 0; i < vowelString.length; i++) {
  let vowel = vowelString[i].toLowerCase();

  if ("aeiou".includes(vowel)) {
    console.log(`vowel ${i}:`, vowel);
    count++;
  }
}

console.log(`Total vowel count:`, count);

// Ek array [2,4,6,8,10] ko aisa convert karo ke har element ka square ban jaye.

let givenArray = [2, 4, 6, 8, 10];
let squareArray = givenArray.map((item) => {
  let square = item ** 2;
  return square;
});

console.log("square array is", squareArray);

// Ek function likho jo do arrays ka intersection (common elements) return kare.

let array11 = [1, 2, 4, 1, 4, 6, 10, 12, 2];
let array2 = [4, 6, 10, 15, 2, 100];

function findIntersection(array1, array2) {
  let result = array1.filter((item) => array2.includes(item));
  return result;
}

let resultIntersection = findIntersection(array11, array2);
console.log("similar element in given array is", resultIntersection);

// Ek function likho jo ek array me duplicate elements remove kare.

let givenDataArray = [1, 2, 1, 4, 5, 7, 5, 9, 1];

function removeDuplication(array) {
  return [...new Set(array)];
}

let removeDuplictionData = removeDuplication(givenDataArray);
console.log("final array is : ", removeDuplictionData);
