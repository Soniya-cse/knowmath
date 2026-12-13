document.addEventListener("DOMContentLoaded", () => {
    const registerForm = document.getElementById("registerForm")
  
    registerForm.addEventListener("submit", (e) => {
      e.preventDefault()
  
      const name = document.getElementById("name").value
      const email = document.getElementById("email").value
      const password = document.getElementById("password").value
      const confirmPassword = document.getElementById("confirmPassword").value
  
      // Validate password match
      if (password !== confirmPassword) {
        alert("Passwords do not match")
        return
      }
  
      // Get existing users from localStorage
      const users = JSON.parse(localStorage.getItem("users")) || []
  
      // Check if email already exists
      if (users.some((user) => user.email === email)) {
        alert("Email already registered")
        return
      }
  
      // Create new user
      const newUser = {
        name,
        email,
        password,
        createdAt: new Date().toISOString(),
      }
  
      // Add user to users array
      users.push(newUser)
  
      // Save updated users array to localStorage
      localStorage.setItem("users", JSON.stringify(users))
  
      // Set current user
      localStorage.setItem(
        "currentUser",
        JSON.stringify({
          name: newUser.name,
          email: newUser.email,
          createdAt: newUser.createdAt,
        }),
      )
      alert("Registered Successfully")
  
      // Redirect to dashboard
      window.location.href = "login.html"
    })
  })
  
  