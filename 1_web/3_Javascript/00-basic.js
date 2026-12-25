// const color0 = "Yellow";
// let color1 = "Yellow";
// var color2 = "Yellow";
// console.log(color0 + "\n" + color1 + "\n" + color2);

// function iamFunction(greeting) {
//     console.log(greeting);
// }

// let message = "Hello World!";
// iamFunction(message);


// let iamObject = {
//     name: "John",
//     age: 30,
//     class: "A",
//     greet: function() {     // This is a method of the object or Constructor function
//         console.log("Hello, my name is " + this.name);
//     }
// };


// console.log(iamObject.name);


// const fs = require("fs");
// const contents = fs.readFileSync("a.txt", "utf-8");     // Read the contents of the file "a.txt" synchronously and store it in the variable 'contents'
// console.log(contents);

// const contents2 = fs.readFileSync("b.txt", "utf-8");    // Read the contents of the file "b.txt" synchronously and store it in the variable 'contents2'
// console.log(contents2);


const fs = require("fs");

fs.readFile("a.txt", "utf-8", function (err, contents) {
  console.log(contents);
});

fs.readFile("b.txt", "utf-8", function (err, contents) {   // Read the contents of the file "b.txt" asynchronously and store it in the variable 'contents'
  console.log(contents);
});

fs.readFile("a.txt", "utf-8", function (err, contents) {    // Read the contents of the file "a.txt" asynchronously and store it in the variable 'contents'
  console.log(contents);
});



// asyn with setTimeout

function run() {
	console.log("I will run after 1s");
}

setTimeout(run, 1000);
console.log("I will run immediately");
