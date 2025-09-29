let firstname = document.getElementById("txtfirstname");
let lastname = document.getElementById("txtlastname");
let email = document.getElementById("txtemail");
let phone = document.getElementById("txtphone");
let address = document.getElementById("txtaddress");
let userimage = document.getElementById("userimage");
let city = document.getElementById("txtcity");
let state = document.getElementById("txtstate");
let zip = document.getElementById("txtzip");

let firstnamespan = document.getElementById("resetfirstname");
let lastnamespan = document.getElementById("resetlastname");
let emailspan = document.getElementById("resetemailname");
let phonespan = document.getElementById("resetphone");
let addressspan = document.getElementById("resetaddress");
let cityspan = document.getElementById("resetcity");
let statespan = document.getElementById("resetstate");
let zipspan = document.getElementById("resetzip");

const firstnamevalidation= /^[A-Za-z]{1,}$/;
const lastnamevalidation = /^[A-Za-z]{1,}$/;
const emailvalidation = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const phonevalidation = /^[0-9]{10}$/;
const addressvalidation = /^[A-Za-z0-9\s,.'-]{3,}$/;
const cityvalidation = /^[A-Za-z\s]{2,}$/;
const statevalidation = /^[A-Za-z\s]{2,}$/;
const zipvalidation = /^[0-9]{6}$/;

firstname.addEventListener("blur", function () {
  if (firstnamevalidation.test(firstname.value)) {
    firstnamespan.textContent = "Valid";
    firstnamespan.className = "success";
  } else {
    firstnamespan.textContent = "Invalid (only letters)";
    firstnamespan.className = "error";
  }
});

lastname.addEventListener("blur", function () {
  if (lastnamevalidation.test(lastname.value)) {
    lastnamespan.textContent = "Valid";
    lastnamespan.className = "success";
  } else {
    lastnamespan.textContent = "Invalid (only letters)";
    lastnamespan.className = "error";
  }
});

email.addEventListener("blur", function(){
  if(emailvalidation.test(email.value)){
    emailspan.textContent = "Valid";
    emailspan.className = "success";
  }
  else{
    emailspan.textContent = "Invalid";
    emailspan.className = "error";
  }
});

phone.addEventListener("blur", function(){
  if(phonevalidation.test(phone.value)){
    phonespan.textContent = "Valid";
    phonespan.className = "success";
  }  
  else{
    phonespan.textContent = "Invalid (10 digits only)";
    phonespan.className = "error";
  }
});

address.addEventListener("blur", function(){
  if(addressvalidation.test(address.value)){
    addressspan.textContent = "Valid";
    addressspan.className = "success";
  }
  else {
    addressspan.textContent = "Invalid (min 3 characters)";
    addressspan.className = "error";
  } 
});

city.addEventListener("blur", function(){
  if(cityvalidation.test(city.value)){
    cityspan.textContent = "Valid";
    cityspan.className = "success";
  }
  else {
    cityspan.textContent = "Invalid (only letters)";
    cityspan.className = "error";
  } 
});

state.addEventListener("blur", function(){
  if(statevalidation.test(state.value)){
    statespan.textContent = "Valid";
    statespan.className = "success";
  }
  else {
    statespan.textContent = "Invalid (only letters)";
    statespan.className = "error";
  }
});

zip.addEventListener("blur", function(){
  if(zipvalidation.test(zip.value)){
    zipspan.textContent = "Valid";
    zipspan.className = "success";
  }
  else {
    zipspan.textContent = "Invalid (6 digits only)";
    zipspan.className = "error";
  }
});

userimage.addEventListener("change", function(){
  const file = this.files[0];
  if(file){
    const reader = new FileReader();
    reader.onload = function(){
      const img = document.getElementById("imagepreview");
      img.src = reader.result;
      img.style.display = "block";
    }
    reader.readAsDataURL(file);
  }
});

const form = document.getElementById("userForm");
form.addEventListener("submit", function(e){
  if(document.querySelector(".error")){
    e.preventDefault();
    alert("Please fix the errors before submitting.");
  }
    const userInfo = `
  First Name: ${firstname.value}
  Last Name: ${lastname.value}
  Email: ${email.value}
  Phone: ${phone.value}
  Address: ${address.value}
  City: ${city.value}
  State: ${state.value}
  ZIP: ${zip.value}
  `;

  // Show in alert
  alert("User Information Submitted:\n" + userInfo);
});
