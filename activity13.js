// //Traditional Function
// function print(str) {
//   console.log(str);
// }
// print("I love JavaScript!!!");

// //Function Expression
// var print = function(str) {
//   console.log(str);
// };
// print("I love JavaScript!!!");

//Arrow Function
// const print = str => console.log(str);
// print("I love JavaScript!!!");

// //ES5 Object Method
// const obj1 = {
//   print: function(str) {
//     console.log(str);
//   }
// };
// obj1.print("I love JavaScript!!!");

////ES6 Object Method
// const obj2 = {
//   print(str) {
//     console.log(str);
//   }
// };
// obj2.print("I love JavaScript!!!");

////ES5 Class
// function Printer(str) {
//   this.print = function() {
//     console.log(str);
//   };
// }
// const p = new Printer("I love JavaScript!!!");
// p.print();

// //ES5 with Prototype
// function Printer() {}
// Printer.prototype.print = function(str) {
//   console.log(str);
// };
// const p = new Printer();
// p.print("I love JavaScript!!!");

// //ES6 Instance Method
// class Printer {
//   print(str) {
//     console.log(str);
//   }
// }
// const p = new Printer();
// p.print("I love JavaScript!!!");

// // Static Method
// class Printer {
//   static print(str) {
//     console.log(str);
//   }
// }
// Printer.print("I love JavaScript!!!");
