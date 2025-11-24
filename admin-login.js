// ================= PATHWISE ADMIN LOGIN (Firebase Auth) =================
// Import Firebase SDK modules
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-analytics.js";
import { getAuth, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-auth.js";

// === Your Firebase Configuration ===
const firebaseConfig = {
  apiKey: "AIzaSyBA023tlqkQsC-SCJqDKaaMhhWRt1MCb8I",
  authDomain: "pathwise-29353.firebaseapp.com",
  projectId: "pathwise-29353",
  storageBucket: "pathwise-29353.firebasestorage.app",
  messagingSenderId: "619214076771",
  appId: "1:619214076771:web:33072dddb95374ac277156",
  measurementId: "G-GH2KC2J7CV"
};

// === Initialize Firebase ===
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);

// === DOM Elements ===
const loginBtn = document.getElementById("login-btn");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const errorMsg = document.getElementById("error-message");

// === Allowed Admin Accounts ===
// (Change this to match actual admin emails from Firebase Auth)
const allowedAdmins = ["tobosorodney@gmail.com", "admin@pathwise.com"];


// === Login Handler ===
loginBtn.addEventListener("click", async () => {
  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();

  if (!email || !password) {
    showError("Please fill out both fields.");
    return;
  }

  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    // Check if user email is an authorized admin
    if (!allowedAdmins.includes(user.email)) {
      showError("Unauthorized account. Access denied.");
      return;
    }

    // Store login state
    localStorage.setItem("isAdminLoggedIn", "true");
    localStorage.setItem("adminEmail", user.email);

    // Redirect to Admin Panel
    window.location.href = "admin.html";
  } catch (error) {
    console.error("Login Error:", error);
    handleFirebaseError(error);
  }
});

// === Utility: Show error message ===
function showError(msg) {
  errorMsg.textContent = msg;
  errorMsg.style.display = "block";
}

// === Handle Firebase Auth Errors Nicely ===
function handleFirebaseError(error) {
  switch (error.code) {
    case "auth/invalid-email":
      showError("Invalid email format.");
      break;
    case "auth/user-not-found":
      showError("No account found with that email.");
      break;
    case "auth/wrong-password":
      showError("Incorrect password.");
      break;
    case "auth/too-many-requests":
      showError("Too many attempts. Please try again later.");
      break;
    default:
      showError("Login failed. Please check credentials and try again.");
  }
}

// === Auto-redirect if already logged in ===
if (localStorage.getItem("isAdminLoggedIn") === "true") {
  window.location.href = "admin.html";
}
