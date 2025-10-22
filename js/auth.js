document.addEventListener("DOMContentLoaded", () => {
  const currentPage = window.location.pathname.split("/").pop(); 

  const user = localStorage.getItem("user");

  
  if (!user && currentPage !== "login.html") {
    window.location.href = "login.html";
    return
  }

  
  if (user && currentPage === "login.html") {
    window.location.href = "dashboard.html";
    return
  }
const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      localStorage.removeItem("user");
      window.location.href = "login.html";
    });
   }
});