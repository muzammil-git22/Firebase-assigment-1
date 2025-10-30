import { auth, onAuthStateChanged,  } from "./config.js";

const welcomeText = document.getElementById("welcomeText");
const logoutBtn = document.getElementById("logoutBtn");

onAuthStateChanged(auth, async (user) => {
  if (user) {
    await user.reload(); // ensure latest info
    console.log("🟢 Logged-in user:", user);
    console.log("🟢 displayName:", user.displayName);

    welcomeText.innerHTML = `Welcome, <b>${user.displayName || "User"}</b>! 🎉`;
  } else {
    window.location.href = "SignIn.html";
  }
});
// ✅ Prevent going back after login
window.history.pushState(null, null, window.location.href);
window.onpopstate = function () {
  window.history.pushState(null, null, window.location.href);
};


