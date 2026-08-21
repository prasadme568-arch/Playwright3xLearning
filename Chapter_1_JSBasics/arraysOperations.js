const browsers=["chrome","Firefox","Safari","Opera","Edge"];
console.log(browsers[0]);
console.log(browsers.at(-1));
console.log(browsers.length);   
let fruits=[];
console.log(fruits.length);

let arr=[1,2,3,4,5];
console.log(arr.length);
console.log(arr);
// Add to END
arr.push(4);
console.log(arr);

// Remove from END
arr.pop();
console.log(arr);

arr.push(5, 6);
console.log(arr);

// Add to BEGINNING
arr.unshift(0);
console.log(arr);

// Remove from BEGINNING
arr.shift();
console.log(arr);

// [ 1, 2, 3, 5, 6 ]   

arr.splice(2, 1);  // from 2nd position remove 1 element
console.log(arr);

arr.splice(2, 0, 99); // from 2nd position remove 0 element and add 99
console.log(arr);


const fs = require("fs");

console.log("Enter your number");
const data = fs.readFileSync(0, "utf8").trim();
console.log(data);