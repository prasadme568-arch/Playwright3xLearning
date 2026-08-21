let str = "madam";

let reverse = str.split("").reverse().join("");

if (str === reverse) {
    console.log("The string is a Palindrome");
} else {
    console.log("The string is not a Palindrome");
}