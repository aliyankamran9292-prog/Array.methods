

let prices = [500, 1200, 350, 90];

let formattedprices = prices.map(price => "Rs. " + price);

console.log(formattedprices);

let students = ["maham", "ali", "sana", "ahmed"];

let capitalwords = students.map(name => name.toLowerCase());
console.log(students);

let itemprices = [200, 450, 800];

let finalBills = itemprices.map(price => price + 50);
console.log(finalBills);
let fruits = ["Apple", "Banana", "Kiwi"];
let wordlengths = fruits.map(item => item.length);
console.log(wordlengths);
let prices = [100, 200, 500, 1000];

let finalBills = prices.map(price => price / 2);
console.log(finalBills);
let score = [45, 82, 19];

let totalscore = score.map(score => score + 5);
console.log(totalscore);
let marks = [35, 60, 45, 85, 90];
let passingMarks = marks.filter(num => num > 50);
console.log(passingMarks);


