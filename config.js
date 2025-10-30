  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-app.js";
  import { getAuth , createUserWithEmailAndPassword, updateProfile ,signInWithEmailAndPassword, onAuthStateChanged, } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-auth.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyBoZCOZyzvf9ZU4e1XjcoIf2jo7Fcwgntk",
    authDomain: "login-signup-page-f32bf.firebaseapp.com",
    projectId: "login-signup-page-f32bf",
    storageBucket: "login-signup-page-f32bf.firebasestorage.app",
    messagingSenderId: "702287281478",
    appId: "1:702287281478:web:eb57283d79c30c55c83947",
    measurementId: "G-HMLMW0HD74"
  };

  //     Firebase
  const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
const auth = getAuth(app);
  export{
    auth,
     createUserWithEmailAndPassword,
     updateProfile,
     signInWithEmailAndPassword,
      onAuthStateChanged, 
  }