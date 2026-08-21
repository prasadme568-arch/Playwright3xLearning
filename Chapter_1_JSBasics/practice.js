// console.log(typeof NaN);
// console.log(typeof undefined);
// console.log(typeof null);

// console.log(x); var x = 5;
// console.log(y); let y = 10;

// console.log(0 || 'hello');
// console.log(0 ?? 'hello');
// console.log(10 % 3);

// let a = 5;
// let b = a++;
// console.log(a, b);

// if ('') { console.log('yes'); } else { console.log('no'); }


// Which value is NOT falsy in JavaScript?
// In JavaScript, the value that is not falsy is a non-empty, non-zero, non-blank value such as a non-empty string, a number other than 0, or an object.

// Common falsy values are:

// false
// 0
// -0
// 0n
// ""
// null
// undefined
// NaN

// Switch statement uses which type of comparison?  n JavaScript, it compares the expression with each case using the === operator,

// Can you use expressions in switch case labels?

// No. In JavaScript, switch case labels must be constant expressions, not arbitrary expressions.

// For example:

// case 1 + 2: is allowed only if the value can be evaluated at compile time as a constant.
// case someValue: is allowed only if someValue is a constant or literal.
// Expressions like case a > b: are not valid as switch case labels.
// So, in short: switch cases use fixed values, not dynamic expressions.

// console.log(Boolean([]));

// let status = 200;
// if (status === 200) {
//   console.log("OK");
// } else if (status === 404) {
//   console.log("Not Found");
// } else {
//   console.log("Other");
// }


// let day = 3;
// switch (day) {
//   case 1: console.log("Mon");
//   case 2: console.log("Tue");
//   case 3: console.log("Wed");
//   case 4: console.log("Thu");
//   default: console.log("Other");
// }

// Which keyword is used to skip the current iteration and continue to the next?

// The keyword is continue.

// It skips the rest of the current loop iteration and moves to the next one.

// for (let i = 0; i < 5; i++) { if (i === 3) break; } console.log(i);
// reference error: i is not defined

