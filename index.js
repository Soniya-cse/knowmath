// Check if user is already logged in
document.addEventListener("DOMContentLoaded", () => {
    const currentUser = localStorage.getItem("currentUser")
  
    if (currentUser) {
      // Redirect to dashboard if already logged in
      window.location.href = "dashboard.html"
    }
  })
  
  