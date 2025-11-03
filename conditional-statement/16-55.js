// 16. Divisibility Check
let num = 9;
if (num % 3 === 0) {
    console.log("Divisible by 3");
} else {
    console.log("Not divisible by 3");
}

// 17. Morning or Afternoon
let time = 10;
if (time < 12) {
    console.log("Morning");
} else {
    console.log("Afternoon");
}

// 18. Teenager Check
let age = 15;
if (age >= 13 && age <= 19) {
    console.log("Teenager");
} else {
    console.log("Not a teenager");
}

// 19. String Content Check
let str = "apple";
if (str.includes("a")) {
    console.log("Contains 'a'");
} else {
    console.log("Does not contain 'a'");
}

// 20. Leap Year Check
let year = 2024;
if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
    console.log("Leap year");
} else {
    console.log("Not a leap year");
}

// 21. Check Negative
num = -5;
if (num < 0) {
    console.log("Negative");
} else {
    console.log("Positive or zero");
}

// 22. Password Match
let input = "1234";
if (input === "1234") {
    console.log("Access granted");
} else {
    console.log("Access denied");
}

// 23. Greater Number
let a = 8, b = 10;
if (a > b) {
    console.log("First is greater");
} else {
    console.log("Second is greater or equal");
}

// 24. Prime Check
num = 7;
let isPrime = true;
if (num <= 1) {
    isPrime = false;
} else {
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            isPrime = false;
            break;
        }
    }
}
if (isPrime) {
    console.log("Prime");
} else {
    console.log("Not prime");
}

// 25. Eligible for Discount
age = 70;
if (age >= 65) {
    console.log("Eligible for senior discount");
} else {
    console.log("Not eligible");
}

// 26. String Comparison
let s1 = "Hello", s2 = "Hello";
if (s1 === s2) {
    console.log("Match");
} else {
    console.log("Do not match");
}

// 27. Multiples of Two
num = 6;
if (num % 2 === 0) {
    console.log("Multiple of 2");
} else {
    console.log("Not a multiple of 2");
}

// 28. Driving License Check
age = 17;
if (age >= 18) {
    console.log("Eligible");
} else {
    console.log("Not eligible");
}

// 29. Letter Case Check
let ch = "a";
if (ch === ch.toLowerCase()) {
    console.log("Lowercase");
} else {
    console.log("Uppercase");
}

// 30. Number Check
num = 8;
if (num >= 0 && num <= 9) {
    console.log("Single-digit");
} else {
    console.log("More than one digit");
}

// 31. Divisibility by 10
num = 50;
if (num % 10 === 0) {
    console.log("Divisible by 10");
} else {
    console.log("Not divisible by 10");
}

// 32. Check Month
let month = 8;
if ([1, 3, 5, 7, 8, 10, 12].includes(month)) {
    console.log("31 days");
} else {
    console.log("Not 31 days");
}

// 33. Password Length Check
let password = "abcd1234";
if (password.length >= 8) {
    console.log("Valid password");
} else {
    console.log("Password too short");
}

// 34. Check for Zero
num = 0;
if (num === 0) {
    console.log("Zero");
} else {
    console.log("Not zero");
}

// 35. Grade A Check
let score = 95;
if (score >= 90) {
    console.log("Grade A");
} else {
    console.log("Less than Grade A");
}

// 36. Empty String Check
str = "";
if (str === "") {
    console.log("Empty");
} else {
    console.log("Not empty");
}

// 37. Multiple of 4
num = 12;
if (num % 4 === 0) {
    console.log("Multiple of 4");
} else {
    console.log("Not a multiple of 4");
}

// 38. Day of the Week
let day = "Sunday";
if (day === "Sunday") {
    console.log("Sunday");
} else {
    console.log("Not Sunday");
}

// 39. String Starts with A
str = "Apple";
if (str.startsWith("A")) {
    console.log("Starts with A");
} else {
    console.log("Does not start with A");
}

// 40. Check for Space
str = "Hello World";
if (str.includes(" ")) {
    console.log("Contains space");
} else {
    console.log("No space");
}

// 41. String Length Even
str = "hello";
if (str.length % 2 === 0) {
    console.log("Even length");
} else {
    console.log("Odd length");
}

// 42. Temperature Conversion
let temp = 105;
if (temp > 100) {
    console.log("Above boiling point");
} else {
    console.log("Below boiling point");
}

// 43. Work Hours Check
time = 14;
if (time >= 9 && time < 17) {
    console.log("Working hours");
} else {
    console.log("Off hours");
}

// 44. BMI Check
let bmi = 22.5;
if (bmi >= 18.5 && bmi <= 24.9) {
    console.log("Healthy");
} else {
    console.log("Not healthy");
}

// 45. Check Odd Number
num = 7;
if (num % 2 !== 0) {
    console.log("Odd");
} else {
    console.log("Even");
}

// 46. Check for Digit
ch = "7";
if (ch >= "0" && ch <= "9") {
    console.log("Digit");
} else {
    console.log("Not a digit");
}

// 47. Check for Exclamation
str = "Hello!";
if (str.endsWith("!")) {
    console.log("Exclamation mark");
} else {
    console.log("No exclamation mark");
}

// 48. Day Check (Weekday or Weekend)
day = "Saturday";
if (["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"].includes(day)) {
    console.log("Weekday");
} else {
    console.log("Weekend");
}

// 49. Check Square Number
num = 25;
if (Number.isInteger(Math.sqrt(num))) {
    console.log("Perfect square");
} else {
    console.log("Not a perfect square");
}

// 50. Temperature Range Check
temp = 20;
if (temp >= 15 && temp <= 25) {
    console.log("Comfortable");
} else {
    console.log("Uncomfortable");
}