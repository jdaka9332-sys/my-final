    document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let valid = true;


    document.querySelectorAll(".error").forEach(err => err.textContent = "");
    document.getElementById("success").hidden = true;

  
    const name = document.getElementById("name");
    if (name.value.trim().length < 2 || name.value.trim().length > 40) {
      document.getElementById("err-name").textContent = "Name must be between 2 and 40 characters.";
      valid = false;
    }

    const email = document.getElementById("email");
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,}$/i;
    if (!emailPattern.test(email.value.trim())) {
      document.getElementById("err-email").textContent = "Enter a valid email address.";
      valid = false;
    }

    const message = document.getElementById("message");
    if (message.value.trim().length < 10) {
      document.getElementById("err-message").textContent = "Message must be at least 10 characters.";
      valid = false;
    }

    const agree = document.getElementById("agree");
    if (!agree.checked) {
      document.getElementById("err-agree").textContent = "You must agree to the terms.";
      valid = false;
    }

    if (valid) {
      document.getElementById("success").hidden = false;
      this.reset();
    }
      });



      