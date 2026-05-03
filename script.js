let form = document.getElementById("contactform");
let button = document.getElementById("send-btn");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  // show success message
  button.innerText = "Message Sent Successfully";
  button.disabled = true;

  // after 3 seconds reset everything
  setTimeout(() => {
    form.reset(); // clears name, email, message
    button.innerText = "Send Message";
    button.disabled = false;
  }, 3000);
});