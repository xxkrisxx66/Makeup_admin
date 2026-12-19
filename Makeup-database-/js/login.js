const form = document.getElementById("login-form");
const message = document.getElementById("login-message");

auth.onAuthStateChanged(user => {
  if (user) window.location.href = "admin.html";
});

form.addEventListener("submit", async event => {
  event.preventDefault();
  message.textContent = "";
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  try {
    await auth.signInWithEmailAndPassword(email, password);
    window.location.href = "admin.html";
  } catch (error) {
    message.textContent = error.message;
  }
});
