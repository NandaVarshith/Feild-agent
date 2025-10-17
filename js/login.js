document.getElementById("loginForm").addEventListener("submit", (e) => {
  e.preventDefault();

  const username = document.getElementById("username").value.trim();
  const email = document.getElementById("email").value.trim();

  if (!username) {
    alert("Please enter your name to continue!");
    return;
  }

  const user = { name: username, email };
  localStorage.setItem("currentUser", username);
  localStorage.setItem("userData", JSON.stringify(user));

  alert(`Welcome, ${username}! 🌾`);
  window.location.href = "index.html";
});

// Auto-redirect if already logged in
if (localStorage.getItem("currentUser")) {
  window.location.href = "index.html";
}
