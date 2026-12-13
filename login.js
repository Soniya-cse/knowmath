document.addEventListener("DOMContentLoaded", () => {
    const loginForm = document.getElementById("loginForm")
  
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault()
  
      const email = document.getElementById("email").value
      const password = document.getElementById("password").value
  
      // Get users from localStorage
      const users = JSON.parse(localStorage.getItem("users")) || []
  
      // Find user with matching email and password
      const user = users.find((u) => u.email === email && u.password === password)
  
      if (user) {
        // Store current user in localStorage
        localStorage.setItem(
          "currentUser",
          JSON.stringify({
            name: user.name,
            email: user.email,
            createdAt: user.createdAt,
          }),
        )
  
        // Redirect to dashboard
        window.location.href = "dashboard.html"
      } else {
        alert("Invalid email or password")
      }
    })
  })
  
  