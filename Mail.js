function sendMail() {
  var userVal = document.getElementById("username").value;
  var emailVal = document.getElementById("email").value;
  var body = "User Name: " + userVal + "%0D%0AEmail: " + emailVal;

  window.location.href =
    "mailto:rfunn2021@https://gmail.com Confirmation&body=" + body;
}
