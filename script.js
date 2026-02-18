console.log("Hello World!, welcome to JS Review");// print statement

//alert("Welcome to JS Review")// enable alert pop ups

// Variable Declaration
const firstName = "Afam";
const lastName = "Okonkwo";
const val = 34;
let isMale = true;
const fullName = firstName + " " + lastName;
console.log("My full name is "+fullName)

// Array Declaration
const arr = [
    'AfamO',
    34,
    true,
    null
]
console.log(arr)
console.log(arr[0]);
console.log(arr[2]);

//Type Casting/Coercion
const x = 42;
const explicit = String(x);
const implicit = x + "";
console.log("Explicit type: "+typeof(explicit));
console.log("Implicit type: "+typeof(implicit));

// Compare variables
const A = 42;
const B = 22;
console.log(A == B);
console.log(A <= B);
let test = (A === '42');
console.log(test);


const a = 42;
const b = 22;

let testA = (a <=42)
let testB = (a ==='42')
console.log(testA && testB);
console.log(testA || testB);
console.log(!testA);

/**
 * Switch statement
 */
let quartile = 25;
// Determine the quartile based on the value of 'quartile' variable
switch(quartile) {
    case 25:
        console.log("First quartile");
        break;
    case 50:
        console.log("Second quartile");
        break;
    case 75:
        console.log("3rd Quartile");
        break;
    default:
        console.log("You are in the 4th quartile")
}

// For loop
// Loop through numbers 0 to 4 and print the index
for( let i = 0; i < 5; i++){
        console.log("My index is "+i)
}
/**
 * Functions
 */
// functions- by declaration

function addTwoNumbers(a, b) {
    return a + b;
}
// function by expression
const addtwoNumbers = function(a, b) {
    return a + b;
}
console.log(addTwoNumbers(2,3));
console.log(addtwoNumbers(2,4));

const sum = (a, b) => a + b;
const log = (output) => console.log(output);
let result = sum(2,5) // gives 7
log("My sum function result is ::"+result); //My sum function result is ::7