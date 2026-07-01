
  // Import the functions you need from the SDKs you need
    import {initializeApp} from "https://www.gstatic.com/firebasejs/12.9.0/firebase-app.js";
    import {getAnalytics} from "https://www.gstatic.com/firebasejs/12.9.0/firebase-analytics.js";
    // TODO: Add SDKs for Firebase products that you want to use
    // https://firebase.google.com/docs/web/setup#available-libraries

    // Your web app's Firebase configuration
    // For Firebase JS SDK v7.20.0 and later, measurementId is optional
    const firebaseConfig = {
    apiKey: "AIzaSyAEr8eCSWrt1vQKGrxfpQSRegmQ1YB3oOU",
    authDomain: "cakeiz-734d5.firebaseapp.com",
    projectId: "cakeiz-734d5",
    storageBucket: "cakeiz-734d5.firebasestorage.app",
    messagingSenderId: "1049313950098",
    appId: "1:1049313950098:web:71ac4c4c6c8013f4c3a94b",
    measurementId: "G-8YYYVBZMFN"
  };

    // Initialize Firebase
    const app = initializeApp(firebaseConfig);
    const analytics = getAnalytics(app);
