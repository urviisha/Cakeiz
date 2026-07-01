import { initializeApp } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-app.js";
import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-auth.js";
import { getDatabase, ref, get } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-database.js";

const firebaseConfig = {
    apiKey: "AIzaSyAEr8eCSWrt1vQKGrxfpQSRegmQ1YB3oOU",
    authDomain: "cakeiz-734d5.firebaseapp.com",
    databaseURL: "https://cakeiz-734d5-default-rtdb.firebaseio.com",
    projectId: "cakeiz-734d5",
    storageBucket: "cakeiz-734d5.appspot.com",
    messagingSenderId: "1049313950098",
    appId: "1:1049313950098:web:71ac4c4c6c8013f4c3a94b"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getDatabase(app);

document.addEventListener("DOMContentLoaded", () => {

    const loginItem = document.getElementById("loginItem");
    const registerItem = document.getElementById("registerItem");
    const profileItem = document.getElementById("profileItem");
    const username = document.getElementById("username");

    onAuthStateChanged(auth, (user) => {
        console.log("Auth user:", user);

        if (user) {

            loginItem.style.display = "none";
            registerItem.style.display = "none";
            profileItem.style.display = "block";

            get(ref(db, "users/" + user.uid))
                .then((snapshot) => {
                    if (snapshot.exists()) {
                        const data = snapshot.val();
                        console.log("DB Data:", data);
                        username.innerText = data.name;
                    } else {
                        username.innerText = "User";
                    }
                })
                .catch((error) => {
                    console.log("DB Error:", error);
                });

        } else {

            loginItem.style.display = "block";
            registerItem.style.display = "block";
            profileItem.style.display = "none";
        }
    });

    window.logout = function () {
        signOut(auth).then(() => {
            alert("Logged out ");
            window.location.reload();
        });
    };

});