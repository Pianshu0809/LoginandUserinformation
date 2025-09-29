console.log("Welcome to login page");

let username = document.getElementById("txtusername");
let usernameSpan = document.getElementById("resetusername");
let password = document.getElementById("txtpassword");
let passwordSpan = document.getElementById("resetpassword");
let loginBtn = document.querySelector("button[type='submit']");

const usernameValidation= /^[A-Za-z]{3,15}$/;
const passwordValidation = /^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[!@#$%^&*])[A-Za-z0-9!@#$%^&*]{8,15}$/;

username.addEventListener("blur", function () {
  if (usernameValidation.test(username.value)) {
    usernameSpan.textContent = "Valid";
    usernameSpan.className = "success";
  } else {
    usernameSpan.textContent = "Invalid (only letters, 3–15 chars)";
    usernameSpan.className = "error";
  }
  checkbuttonstate();

});

password.addEventListener("blur", function () {
  if (passwordValidation.test(password.value)) {
    passwordSpan.textContent = "Valid";
    passwordSpan.className = "success";
  } else {
    passwordSpan.textContent = "Invalid (8–15 chars, must include A-Z, a-z, 0-9 & special)";
    passwordSpan.className = "error";
  }

  checkbuttonstate();
});

function checkbuttonstate(){
  if(usernameValidation.test(username.value)&& passwordValidation.test(password.value)){
    btnlogin.disabled = false;
  } 
  else 
    {
      btnlogin.disabled = true;
    }
}

 
