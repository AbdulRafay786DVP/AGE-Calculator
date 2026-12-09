let name = prompt("Enter your name:");
let age = prompt("Enter your age:");
if(age >= 18) {
  console.log("Hello " + name + "! You are an adult.");
    alert("Hello " + name + "! You are an adult.");
}
else {
    console.log("Hello " + name + "! You are  a minor.");
    alert("Hello " + name + "! You are  a minor.");
}
function checkAge() {
  if(age >= 18) {
    console.log("Hello " + name + "! You are an adult.");
    alert("Hello " + name + "! You are an adult.");
  }
  else {
    console.log("Hello " + name + "! You are a minor.");
    alert("Hello " + name + "! You are a minor.");
  }
} 