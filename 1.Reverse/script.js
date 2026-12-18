let string = "ankit";


let array = string.split("");
console.log("string to array:", array); // use split method convert string to array


let reverse = array.reverse("");
console.log("reverse array:", reverse); // use reverse method  array reversed


let reverseArray = reverse.join("");
console.log("array to string:", reverseArray); // use join method convert array to string

// manually :-

let num = [1, 2, 3, 4, 5];

let length = 0;

for (let items of num) {
    length++;
}
console.log("length:", length);

for (let i = num.length - 1; i >= 0; i--) {
    console.log(num[i]);
}



