//Object.assign(target, ...sources) → copies properties from one or more objects (sources) into another object (target).
//cloning(copying) an object
let use={
    name:"vishakha",
    age:20,
}
let use1={
    lastname:"jangir",

}
let merge=Object.assign({},use,use1);
let clone=Object.assign({},use);
let result2=JSON.stringify(merge);
let result1=JSON.stringify(clone);
document.getElementById("clone").innerHTML="clone copy object:"+result1;
document.getElementById("merging").innerHTML="merging two object in one :"+result2;
//structuredClone() is a built-in method in JavaScript that makes a deep copy of an object.
//copies everything ,including nested object/array and new obect completely seperate (Changes in clone don’t affect original)
//but in the Object.assign() makes a shallow copy.note =>That means nested objects/arrays are still linked (shared).
let user2={
    a:1,
    b:2,
    user3:{c:3}
}
let clone4=structuredClone(user2);
clone4.user3.c="clone4change";
let r1=JSON.stringify(user2);
document.getElementById("clone3").innerHTML="By using structuredClone() "+r1;

let clone3=Object.assign({},user2);
clone3.user3.c="clone3change";
let r2=JSON.stringify(user2);
document.getElementById("clone4").innerHTML="By using Object.assign()"+r2;

//array function
// If result < 0 → a comes before b

// If result > 0 → b comes before a

// If result = 0 → order doesn’t change
let arr=[12,34,1,5,67]
let arr1=arr.sort((a,b)=>a-b);
console.log(arr1)
let r3=JSON.stringify(arr1);
let reverse= arr1.reverse();
let r4=JSON.stringify(reverse);
let filter=arr.filter(x=>x%2==0);
let r5=JSON.stringify(filter);
let map=[1,2,3].map(x=>x*2);
let r6=JSON.stringify(map);
document.getElementById("asesort").innerHTML="Asending oredr array"+r3+".     desending oredr"+r4+"   base on this condition x%2==0. another array   "+r5+"map array([1,2,3].map(x => x*2);=>"+r6;
// array string object Destructuring
let arr5 =["vish", 20, "A"];
let [name1, age, ,...all]=arr5;
console.log("name: "+name1+".   gae"+age+".   ata all in array: "+all+""+"");
//string
let[one,two,three]="123";
let [one1, two2, three3] = new Set([1, 2, 3]);
console.log("one:"+one+"    two:"+two+"    three"+three+"")
console.log("one:"+one1+"    two:"+two2+"    three:"+three3+"")
//object loop
let obj={
    one:1,
    two:2,
    three:3

}
for(let[key,value]of Object.entries(obj)){
    console.log(`key:${key}, value:${value}`)
}
//swap vaule
let d1="data1";
let d2="data2";
[d1,d2]=[d2,d1];
console.log(`d1:${d1}, d2:${d2}`)

//prompt using destructuring assignment
let[name3=prompt('name?'), surname=prompt('surname?')]=[];
alert(name3)
alert(surname)
//Object destructuring
let options = {
  title: "Menu"
};

let {width: w = 100, height: h = 200, title} = options;

alert(title);  // Menu
alert(w);      // 100
alert(h);   //200
