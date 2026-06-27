function calculate(){

let name = document.getElementById("name").value;

let price = Number(document.getElementById("car").value);

let days = Number(document.getElementById("days").value);

if(name=="" || days<=0){
document.getElementById("result").innerHTML="Please enter valid details.";
return;
}

let total = price * days;

document.getElementById("result").innerHTML =
"Thank you, " + name + "!<br>Total Rent = ₹" + total;
// Sign Up
function signup(){

let name=document.getElementById("name").value;
let email=document.getElementById("email").value;
let password=document.getElementById("password").value;

localStorage.setItem("name",name);
localStorage.setItem("email",email);
localStorage.setItem("password",password);

alert("Account Created Successfully!");

window.location="login.html";

}

// Login
function login(){

let email=document.getElementById("loginEmail").value;
let password=document.getElementById("loginPassword").value;

let savedEmail=localStorage.getItem("email");
let savedPassword=localStorage.getItem("password");

if(email===savedEmail && password===savedPassword){

alert("Login Successful");

window.location="index.html";

}
else{

alert("Invalid Email or Password");

}

}

// Booking
function bookCar(){

let pickup=document.getElementById("pickup").value;
let drop=document.getElementById("drop").value;
let pickupDate=document.getElementById("pickupDate").value;
let returnDate=document.getElementById("returnDate").value;

if(pickup=="" || drop==""){

alert("Please fill all details");

return;

}

document.getElementById("bookingResult").innerHTML=
"✅ Booking Confirmed!<br><br>Pickup: "+pickup+
"<br>Drop: "+drop+
"<br>Pickup Date: "+pickupDate+
"<br>Return Date: "+returnDate;

}

}