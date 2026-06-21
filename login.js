
// const username = document.getElementById('username');
// const eye1 = document.getElementById('eye1');
// const eyeSlash1 = document.getElementById('eyeSlash1');
// const eye2 = document.getElementById('eye2');
// const eyeSlash2 = document.getElementById('eyeSlash2');
// const passwordInput = document.getElementById('password');
// const confirmInput = document.getElementById('confirmPassword');
// const login = document.getElementById('login');

// // Toggle password visibility for main password
// eye1.addEventListener('click', () => {
//   eye1.style.display = 'none';
//   eyeSlash1.style.display = 'inline';
//   passwordInput.type = 'text';
// });
// eyeSlash1.addEventListener('click', () => {
//   eye1.style.display = 'inline';
//   eyeSlash1.style.display = 'none';
//   passwordInput.type = 'password';
// });

// // Toggle visibility for confirm password
// eye2.addEventListener('click', () => {
//   eye2.style.display = 'none';
//   eyeSlash2.style.display = 'inline';
//   confirmInput.type = 'text';
// });
// eyeSlash2.addEventListener('click', () => {
//   eye2.style.display = 'inline';
//   eyeSlash2.style.display = 'none';
//   confirmInput.type = 'password';
// });

// // Confirm password validation
// login.addEventListener('click', function (e) {
//   e.preventDefault();
//   const name = username.value.trim();
//   const password = passwordInput.value;
//   const confirmPassword = confirmInput.value;
//   const result = document.querySelector('.result');
//   if(name ===" "){
//     result.innerHTML="You must be enter username";
//     result.style.color="red";
//     return;
//   }
//   const strongPasswordRegex = /^(?=.*[0-9])(?=.*[!@#$%^&*])[A-Za-z0-9!@#$%^&*]{8,}$/;

//   if (!strongPasswordRegex.test(password)) {
   
//     result.innerHTML="Password must be at least 8 characters, include at least 1 number and 1 special character.";
//     result.style.color="red";
//     return;
//   }

//   if (password !== confirmPassword) {
    
//     result.innerHTML="Passwords do not match!";
//     result.style.color="red";
//     return;
//   }

  
//   // result.innerHTML="Login successful!";
//   // result.style.color="green";
//   window.location.href = 'index.html';
// });

// Grab elements
const email = document.getElementById('email');
const eye1 = document.getElementById('eye1');
const eyeSlash1 = document.getElementById('eyeSlash1');
const eye2 = document.getElementById('eye2');
const eyeSlash2 = document.getElementById('eyeSlash2');
const passwordInput = document.getElementById('password');
const confirmInput = document.getElementById('confirmPassword');
const login = document.getElementById('login');
const result = document.querySelector('.result');

// Toggle password visibility
function toggleEye(input, eye, eyeSlash) {
  eye.addEventListener('click', () => {
    input.type = 'text';
    eye.style.display = 'none';
    eyeSlash.style.display = 'inline';
  });

  eyeSlash.addEventListener('click', () => {
    input.type = 'password';
    eye.style.display = 'inline';
    eyeSlash.style.display = 'none';
  });
}

// Setup toggle for both password fields
toggleEye(passwordInput, eye1, eyeSlash1);
toggleEye(confirmInput, eye2, eyeSlash2);

// Validation & login
login.addEventListener('click', function (e) {
  e.preventDefault();

  const mail = email.value.trim();
  const password = passwordInput.value;
  const confirmPassword = confirmInput.value;

  if (mail === "") {
    result.innerHTML = "You must be enter email.";
    result.style.color = "red";
    return;
  }

  const strongPasswordRegex = /^(?=.*[0-9])(?=.*[!@#$%^&*])[A-Za-z0-9!@#$%^&*]{8,}$/;

  if (!strongPasswordRegex.test(password)) {
    result.innerHTML = "Password must be at least 8 characters, include at least 1 number and 1 special character.";
    result.style.color = "red";
    return;
  }

  if (password !== confirmPassword) {
    result.innerHTML = "Passwords do not match!";
    result.style.color = "red";
    return;
  }
  
  // Simulate login success
  localStorage.setItem('isLoggedIn', 'true');
  window.location.href = 'index.html';
  
});




