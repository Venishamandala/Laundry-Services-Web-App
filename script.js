let cart = [];

function addToCart(service){
cart.push(service);
document.getElementById("cartText").innerText =
"Cart: " + cart.join(", ");
}

function bookService(event){

event.preventDefault();

if(cart.length === 0){
alert("Please select at least one service");
return;
}

emailjs.send("YOUR_SERVICE_ID","YOUR_TEMPLATE_ID",{

name:document.getElementById("name").value,
email:document.getElementById("email").value,
phone:document.getElementById("phone").value,
date:document.getElementById("date").value,
address:document.getElementById("address").value,
service:cart.join(", ")

})
.then(function(){

alert("Booking Successful! Email Sent ✅");

document.querySelector("form").reset();
cart=[];
document.getElementById("cartText").innerText="Cart: Empty";

});
}