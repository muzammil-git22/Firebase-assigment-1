import {auth, createUserWithEmailAndPassword ,updateProfile ,signInWithEmailAndPassword} from "./config.js";
window.SignUp = async (event) => {
  event.preventDefault();
  const firstName = document.getElementById("FirstName").value.trim();
  const lastName = document.getElementById("LastName").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const fullName = `${firstName} ${lastName}`;
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    console.log("✅ User created:", user);
    // ✅ Update full name in Firebase
    await updateProfile(user, { displayName: fullName });
    await user.reload(); // refresh user data
    console.log("🟢 Updated displayName:", user.displayName);
    alert(`Welcome, ${user.displayName}! 🎉`);
    window.location.href = "SignIn.html";
  } catch (error) {
    if (error.code === "auth/email-already-in-use") {
      alert("⚠️ This email is already registered! Please sign in instead.");
      window.location.href = "SignIn.html";
    } else {
      alert(error.message);
      console.error("❌ Error:", error);
    }
  }
  firstName.value = "";
  lastName.value = "";
  email.value = "";
  password.value = "";
};
// window.SignIn = (event) =>{
//   event.preventDefault();
// let email = document.getElementById("user-email")
// let password = document.getElementById("user-password")
//  signInWithEmailAndPassword(auth, email.value, password.value)
//     .then((userCredential) => {
//       const user = userCredential.user;
//       console.log("✅ User signed in:", user);

//       alert(`Welcome back, ${user.displayName || "User"}! 🎉`);
//       window.location.href = "home.html"; // 👈 Redirect page after login
//     })
//     .catch((error) => {
//       const errorCode = error.code;

//       if (errorCode === "auth/user-not-found") {
//         alert("❌ No account found with this email. Please sign up first!");
//         window.location.href = "SignUp.html";
//       } else if (errorCode === "auth/wrong-password") {
//         alert("⚠️ Incorrect password. Please try again.");
//       } else if (errorCode === "auth/invalid-email") {
//         alert("⚠️ Invalid email format!");
//       } else {
//         alert(error.message);
//       }

//       console.error("❌ Error:", error);
//     });

//   email.value = "";
//   password.value = "";
// }
window.SignIn = async (event) => {
  event.preventDefault();
  const email = document.getElementById("user-email").value.trim();
  const password = document.getElementById("user-password").value.trim();
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    await user.reload(); // 🔥 ensures we get updated displayName
    console.log("✅ Signed in user:", user);
    console.log("🟢 Name from Firebase:", user.displayName);
    alert(`Welcome back, ${user.displayName || "User"}! 🎉`);
    window.location.href = "home.html";
  } catch (error) {
    const errorCode = error.code;
    if (errorCode === "auth/user-not-found") {
      alert("❌ No account found with this email. Please sign up first!");
      window.location.href = "SignUp.html";
    } else if (errorCode === "auth/wrong-password") {
      alert("⚠️ Incorrect password. Please try again.");
    } else if (errorCode === "auth/invalid-email") {
      alert("⚠️ Invalid email format!");
    } else {
      alert(error.message);
    }
    console.error("❌ Error:", error);
  }
  email.value = "";
  password.value = "";
};





