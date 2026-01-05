// variables

// A) Syntax

/* 
  - Variables are memory spaces (like a box) that store values that can be retrieved later. Values can be modified as needed.
  - we can create variables using keywords : var, let, const.
  - 
  - syntaxe: var varName = "value";
  - The variable name "varName" must be meaningful and comply with certain writing rules.
  - assignement varName <-- "value". we assign "value" to the "box" varName and we can use it as many times as we want.
  - In JS types are dynamic: there are types, but we don't use type-specific keywords (like other languages, for exp. string, int, float, ...). The type is automatically inferred from the given value.

 */

// declaration and initialisation

var myLang = "JavaScript"; // type: string
var my_lang = 'Language';
let myValue1 = 6; // type: number
let my_value_2 = 2;

console.log('myLang'); // Error, be careful
console.log(myLang);

// assignement (fr: affectation de variable)
myLang = "jS";
console.log(myLang);

// B) var and let

/*
  - var was used between 1995 (birth of js) and 2015
  - let was used after 2015 and var was outdated

*/ 



// C) const
// for "constant", is a variable that we can't change the value
// constant has many useful applications in: fixed valeus, functions, modules, classes, objects, ... (see EcmaScript)

const X = 24;
const PI = 3.14;

x = 12; // TypeERROR: can't do assignement to const variable

// D) Diplaygin variables

let firstName = "John"; // string
let lastName = "Doe"; // string

let myAge = 32; // number

let data = "My name is: " + firstName + " " + lastName + ", my age is: " + myAge;

console.log(data);

// note that we use '+' operator betwenn stirngs and myAge which is a number. Everything is correct and working well without errors. This is possible because JavaScript has dynamic typing.

let minor = true; // boolean type
let notMinor = false; // boolean type

console.log("I'm not minor: " + notMinor);
