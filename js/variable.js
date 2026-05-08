name="ram"
address="Lagankhel"
paid=true
mode="online"
age=22
age=24
product="keyboard"
firstName="ram"
lastName="bahadur"
// full name="ram bahadur"
// full_name="ram bahadur" //snake case
// fullName="ram bahadur"//camel case

fullName = firstName + lastName

console.log(name)
console.log(address)
console.log(age)
console.log(product)
console.log(fullName)
// console.log(full_name)

// variable declaration and initialization and re-initialization

var color="white"
var color="black"
var color="red"
var color="blue"
console.log("color",color);

let size="md";
// let size="sm";//error: cannot redeclare size variable previously created using ;et keyboard
size="sm";
size="lg";
size="xl";
console.log("size",size);

const pic =3.145;
// const pic =3.345;
// error:cannot reinitialize the same variable
console.log("pic",pic);