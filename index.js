let form = document.getElementById('contactForm');

form.addEventListener('submit', function (e) {
  e.preventDefault();

  let email = document.getElementById('email').value;
  let password = document.getElementById('password').value;
  let contact = document.getElementById('contact').value;
  let message = document.getElementById('message').value;

  if (!validator.isEmail(email)) {
  alert("Invalid email address.");
  return;
  }

  if (!validator.isStrongPassword(password, {
    minLength: 8,
    minLowercase: 1,
    minUppercase: 1,
    minNumbers: 1,
    minSymbols: 0
 
  } ) ) return;{
    alert("Password must be strong ");
  }

  if (!validator.isLength(contact, { min: 10 })) return; {
    alert("Invalid mobile number.");
  }

  if (!validator.isLength(message, { max: 150 })) {
   alert("Message must be under 150 characters .");
   return;
  }

  else {
    alert("Form submitted successfully!");
    console.log({ email, password, contact, message });
    return;
  }
});
