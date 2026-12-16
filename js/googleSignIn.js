/**
 * Prihlasovanie cez Google pomocou Firebase Authentication.
 * Ak je používateľ prihlásený, jeho celé meno sa automaticky dopĺňa do polí
 * formulárov (autor článku, autor komentára, meno pri názore).
 *
 * Pred použitím vlož do firebaseConfig údaje svojho projektu z Firebase konzoly.
 */
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {
    getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";

// TU VLOŽ SVOJE ÚDAJE z Firebase konzoly (Project settings -> Your apps -> Web app)
const firebaseConfig = {
    apiKey: "AIzaSyCAP_eiAbS44Z50YLnBqQwaNsS1yMe9Z-s",
    authDomain: "rock-by-patsix.firebaseapp.com",
    projectId: "rock-by-patsix",
    storageBucket: "rock-by-patsix.firebasestorage.app",
    messagingSenderId: "579878448755",
    appId: "1:579878448755:web:623fdca99b51ed14a38406"
};

// id polí formulárov, do ktorých sa dopĺňa meno prihláseného používateľa
const AUTHOR_FIELD_IDS = ["author", "commentAuthor", "meno"];

// id polí formulárov, do ktorých sa dopĺňa e-mail prihláseného používateľa
const EMAIL_FIELD_IDS = ["email"];

let userName = "";
let userEmail = "";

const el = id => document.getElementById(id);

/**
 * Doplní meno a e-mail prihláseného používateľa do všetkých formulárových polí,
 * ktoré sú práve na stránke. Ak nie je nikto prihlásený, nič nemení.
 */
export function fillAuthors() {
    if (!userName) return;
    AUTHOR_FIELD_IDS.forEach(id => {
        const input = el(id);
        if (input) input.value = userName;
    });
    if (!userEmail) return;
    EMAIL_FIELD_IDS.forEach(id => {
        const input = el(id);
        if (input) input.value = userEmail;
    });
}

function clearFields(ids, previousValue) {
    if (!previousValue) return;
    ids.forEach(id => {
        const input = el(id);
        if (input && input.value === previousValue) input.value = "";
    });
}

function showSignInError(message) {
    el("signInError").textContent = message;
}

function setUser(name, email) {
    const previousName = userName;
    const previousEmail = userEmail;
    userName = name || "";
    userEmail = email || "";

    el("signInBt").classList.toggle("hiddenElm", Boolean(userName));
    el("SignedIn").classList.toggle("hiddenElm", !userName);
    el("userName").textContent = userName;

    if (userName) {
        fillAuthors();
    } else {
        clearFields(AUTHOR_FIELD_IDS, previousName);
        clearFields(EMAIL_FIELD_IDS, previousEmail);
    }
}

const ERROR_MESSAGES = {
    "auth/unauthorized-domain": "Táto adresa nie je povolená vo Firebase (Authentication -> Settings -> Authorized domains).",
    "auth/popup-blocked": "Prehliadač zablokoval okno prihlásenia, povoľ vyskakovacie okná pre túto stránku.",
    "auth/popup-closed-by-user": "Okno prihlásenia bolo zatvorené.",
    "auth/cancelled-popup-request": "Prihlásenie bolo zrušené.",
    "auth/operation-not-allowed": "Prihlasovanie cez Google nie je vo Firebase zapnuté (Authentication -> Sign-in method)."
};

export default function initGoogleSignIn() {
    if (firebaseConfig.apiKey.startsWith("VLOZ_")) {
        showSignInError("Chýba konfigurácia Firebase: vlož ju do js/googleSignIn.js.");
        return;
    }

    const auth = getAuth(initializeApp(firebaseConfig));
    const provider = new GoogleAuthProvider();

    el("signInBt").onclick = () => {
        showSignInError("");
        signInWithPopup(auth, provider).catch(error => {
            console.log(error);
            showSignInError(ERROR_MESSAGES[error.code] || "Prihlásenie zlyhalo: " + error.code);
        });
    };

    el("signOutBt").onclick = () => {
        signOut(auth).catch(error => console.log(error));
    };

    // Firebase si pamätá prihlásenie aj po obnovení stránky
    onAuthStateChanged(auth, user => setUser(user ? user.displayName : "", user ? user.email : ""));
}