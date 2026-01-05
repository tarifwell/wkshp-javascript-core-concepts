
// ---- A) comments
// 	we can write comments and notes, they are ignored in final code and not displayed on the screen

	// one-line comments

	/* multi-lines comments
		line 2
		line 3
		... 
	*/

	/** automatic comment completion (using 3*)
	 * more organised and readable
	 * line 1
	 * line 2
	 * ... */

	/** */

	/* comments and notes in js are usefull: 
		- to explain code, espacially functions
		- to facilitate the work of the team
	*/

// ---

// comments can be, also, helpfull to Activate/Deactivate some code

	// like this (by using shorcuts ctrl+/):
	// console.log("hello 1");
	// console.log("hello 2");
	// console.log("hello 3");
	// console.log("hello 4");
	// console.log("hello 5");
	// ...

	// or like this:
	/*
	console.log("hello 1");
	console.log("hello 2");
	console.log("hello 3");
	console.log("hello 4");
	console.log("hello 5");
	...
	*/





// ---- B) Display methods
// we can display text on the screen with different methods

// method 1: in the console
console.log("Hello, by console.log()");
console.info("Hello, by console.log()");
console.error("Hello, by console.log()");

// method 2: using alert()
// This way is currently rarely used and not recommended.
// Other ways are preferred
alert("hello, by alert() method");

// method 3: using object document
document.write('hello, by document.write()');
document.write('<h2>title 2, by document.write()</h2>');

