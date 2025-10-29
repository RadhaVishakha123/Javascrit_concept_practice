let datetime=new Date();
console.log(datetime);
//new Date(year, month, day, hours, minutes, seconds, ms)
let date1=new Date(0, 1, 2025, 30, 12, 0);//month start from 0(jan=0,fab=1 ...)
console.log(date1)
// 1 second = 1000 milliseconds

// So:

// 1000 ms = 1 second

// 60,000 ms = 1 minute

// 3,600,000 ms = 1 hour

// 86,400,000 ms = 1 day
let timestamp=Date.now();
console.log(timestamp);
let d=new Date(timestamp);
console.log(d.toDateString());
console.log(d.toLocaleDateString());
console.log(d.getDate());
console.log(d.getMonth+1);
//No need for + to join strings
// You can put any JavaScript expression inside ${ }
//${ } is used inside backticks ` for string interpolation (putting variables/expressions directly into a string).
let now = new Date();

let formatted = `${now.getDate()}-${now.getMonth() + 1}-${now.getFullYear()} 
${now.getHours()}:${now.getMinutes()}:${now.getSeconds()}`;

console.log(formatted);

let v = new Date();

v.setFullYear(2030);
v.setMonth(11);       // December (month is 0-based)
v.setDate(25);        // 25th
v.setHours(10, 30, 0);// 10:30:00

console.log(d);
