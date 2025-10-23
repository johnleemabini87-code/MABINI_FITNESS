// LOGIN VALIDATION
function validateLogin(event) {
  event.preventDefault();
  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value.trim();

  if (username === "" || password === "") {
    alert("Please fill in all fields.");
    return false;
  }

  if (password.length < 6) {
    alert("Password must be at least 6 characters.");
    return false;
  }

  // ✅ Check saved user (from Sign-Up)
  const storedUser = JSON.parse(localStorage.getItem("fitnessUser"));
  if (!storedUser || storedUser.username !== username || storedUser.password !== password) {
    alert("Invalid username or password. Please try again or sign up first.");
    return false;
  }

  alert("Login successful! Welcome " + username + "!");
  // ✅ Redirect to home page
  window.location.href = "home.html";
  return true;
}

// SIGN-UP FUNCTIONALITY
function registerUser(event) {
  event.preventDefault();
  const username = document.getElementById('signupUsername').value.trim();
  const email = document.getElementById('signupEmail').value.trim();
  const password = document.getElementById('signupPassword').value.trim();
  const confirmPassword = document.getElementById('confirmPassword').value.trim();

  if (!username || !email || !password || !confirmPassword) {
    alert("Please fill in all fields.");
    return false;
  }

  if (password.length < 6) {
    alert("Password must be at least 6 characters long.");
    return false;
  }

  if (password !== confirmPassword) {
    alert("Passwords do not match!");
    return false;
  }

  // ✅ Save user data locally (simulating backend)
  localStorage.setItem("fitnessUser", JSON.stringify({ username, email, password }));
  alert("Account created successfully! You can now log in.");
  window.location.href = "login.html";
  return true;
}

// CALENDAR NOTES
const saveBtn = document.getElementById('saveNote');
if (saveBtn) {
  saveBtn.addEventListener('click', () => {
    const date = document.getElementById('datePicker').value;
    const note = document.getElementById('note').value;
    if (!date || !note) {
      alert("Please select a date and enter a note.");
      return;
    }

    const notesDiv = document.getElementById('notes');
    const entry = document.createElement('div');
    entry.innerHTML = `<strong>${date}:</strong> ${note}`;
    entry.style.margin = '10px 0';
    notesDiv.appendChild(entry);

    document.getElementById('note').value = "";
  });
}
