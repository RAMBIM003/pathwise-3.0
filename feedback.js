// feedback.js

// Import Firebase SDKs
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-analytics.js";

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBA023tlqkQsC-SCJqDKaaMhhWRt1MCb8I",
  authDomain: "pathwise-29353.firebaseapp.com",
  projectId: "pathwise-29353",
  storageBucket: "pathwise-29353.firebasestorage.app",
  messagingSenderId: "619214076771",
  appId: "1:619214076771:web:33072dddb95374ac277156",
  measurementId: "G-GH2KC2J7CV"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);

console.log("🔥 feedback.js connected!");
console.log("Firestore DB object:", db);

// -----------------------
// Quick Firestore Test
// -----------------------
async function testFirestore() {
  try {
    const docRef = await addDoc(collection(db, "pathwise_feedback"), {
      test: "Hello from testFirestore!",
      timestamp: new Date()
    });
    console.log("✅ Test document added with ID:", docRef.id);
  } catch (err) {
    console.error("❌ Test document failed:", err);
  }
}

// Run test immediately
testFirestore();

// -----------------------
// Form Submission Logic
// -----------------------
document.addEventListener("DOMContentLoaded", () => {
  const feedbackForm = document.querySelector(".feedback-form");

  if (!feedbackForm) {
    console.error("❌ Feedback form not found!");
    return;
  }

  feedbackForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
      alert("⚠️ Please fill out all fields before submitting.");
      return;
    }

    try {
      const docRef = await addDoc(collection(db, "pathwise_feedback"), {
        name: name,
        email: email,
        feedback: message,
        timestamp: new Date()
      });

      console.log("✅ Feedback submitted with ID:", docRef.id);
      alert("✅ Thank you for your feedback!");
      feedbackForm.reset();
    } catch (error) {
      console.error("❌ Error adding feedback:", error);
      alert("❌ Something went wrong while submitting feedback.");
    }
  });
});
