let id = (id) => document.getElementById(id);
let classes = (classes) => document.getElementsByClassName(classes);

let username = id("username"),
  email = id("email"),
  password = id("password"),
  confirmPassword = id("confirm-password"),
  form = id("form"),
  errorMsg = classes("error"),
  successIcon = classes("success-icon"),
  failureIcon = classes("failure-icon");

let letter = id("letter"),
  capital = id("capital"),
  number = id("number"),
  length = id("length");

// 1. Проверка сложности пароля в реальном времени
password.onkeyup = function () {
  if (password.value.match(/[a-z]/g)) {
    letter.classList.remove("invalid");
    letter.classList.add("valid");
  } else {
    letter.classList.remove("valid");
    letter.classList.add("invalid");
  }

  if (password.value.match(/[A-Z]/g)) {
    capital.classList.remove("invalid");
    capital.classList.add("valid");
  } else {
    capital.classList.remove("valid");
    capital.classList.add("invalid");
  }

  if (password.value.match(/[0-9]/g)) {
    number.classList.remove("invalid");
    number.classList.add("valid");
  } else {
    number.classList.remove("valid");
    number.classList.add("invalid");
  }

  if (password.value.length >= 8) {
    length.classList.remove("invalid");
    length.classList.add("valid");
  } else {
    length.classList.remove("valid");
    length.classList.add("invalid");
  }
};

// Функция показа красной ошибки или зелёной галочки
let setFieldStatus = (input, serial, isValid, message = "") => {
  if (!isValid) {
    errorMsg[serial].innerHTML = message;
    input.style.border = "2px solid red";
    failureIcon[serial].style.opacity = "1";
    successIcon[serial].style.opacity = "0";
    return false;
  } else {
    errorMsg[serial].innerHTML = "";
    input.style.border = "2px solid green";
    failureIcon[serial].style.opacity = "0";
    successIcon[serial].style.opacity = "1";
    return true;
  }
};

let engine = (input, serial, message) => {
  return setFieldStatus(input, serial, input.value.trim() !== "", message);
};

let isPasswordStrong = (pwd) => {
  return (
    /[a-z]/.test(pwd) &&
    /[A-Z]/.test(pwd) &&
    /[0-9]/.test(pwd) &&
    pwd.length >= 8
  );
};

// Проверка при нажатии Submit
form.addEventListener("submit", (e) => {
  e.preventDefault();

  let isUserValid = engine(username, 0, "Username cannot be blank");
  let isEmailValid = engine(email, 1, "Email cannot be blank");

  let isPwdValid = false;
  if (password.value.trim() === "") {
    isPwdValid = setFieldStatus(password, 2, false, "Password cannot be blank");
  } else if (!isPasswordStrong(password.value)) {
    isPwdValid = setFieldStatus(password, 2, false, "Password does not meet complexity requirements");
  } else {
    isPwdValid = setFieldStatus(password, 2, true);
  }

  // 2. Проверка подтверждения пароля
  let isConfirmValid = false;
  if (confirmPassword.value.trim() === "") {
    isConfirmValid = setFieldStatus(confirmPassword, 3, false, "Please confirm your password");
  } else if (confirmPassword.value !== password.value) {
    isConfirmValid = setFieldStatus(confirmPassword, 3, false, "Passwords do not match");
  } else {
    isConfirmValid = setFieldStatus(confirmPassword, 3, true);
  }

  // 4. Сохранение данных в localStorage и переход на вторую страницу
  if (isUserValid && isEmailValid && isPwdValid && isConfirmValid) {
    localStorage.setItem("savedUsername", username.value.trim());
    localStorage.setItem("savedEmail", email.value.trim());
    localStorage.setItem("savedPassword", password.value);

    window.location.href = "result.html";
  }
});
