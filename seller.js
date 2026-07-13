const form = document.getElementById("sellerForm");
const message = document.getElementById("message");

form.addEventListener("submit", function(e){

    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let business = document.getElementById("business").value.trim();
    let category = document.getElementById("category").value;
    let address = document.getElementById("address").value.trim();

    if(name=="" || email=="" || phone=="" || business=="" || category=="" || address==""){
        message.style.color="red";
        message.innerHTML="Please fill all fields.";
        return;
    }

    if(phone.length!=10){
        message.style.color="red";
        message.innerHTML="Enter a valid 10-digit phone number.";
        return;
    }

    message.style.color="green";
    message.innerHTML="🎉 Registration Successful! Welcome Seller.";

    form.reset();

});