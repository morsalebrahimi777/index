document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("loginForm");
  console.log("Hello");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const username = document.getElementById("username");
    const password = document.getElementById("password");

    let valid = true;

    
    if (username.value.trim() === "") {
      username.classList.add("is-invalid");
      valid = false;
    } else {
      username.classList.remove("is-invalid");
    }

    
    if (password.value.trim() === "") {
      password.classList.add("is-invalid");
      valid = false;
    } else {
      password.classList.remove("is-invalid");
    }
    
    if (valid) {
    
      localStorage.setItem("loggedInUser", username.value);

    
      window.location.href = "index.html";
    }
  });
});