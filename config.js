/* GlobeAid settings. This is the only file you need to edit.
   Write each value between the quotes "". Keep every comma.
   To see what is working: https://globeaid.github.io/?check=1 */
window.SITE_SETTINGS = {
  siteName:   "GlobeAid",
  siteNameUr: "گلوب ایڈ",

  adminEmail: "razarazaraza243@gmail.com",   // the owner of the key portal

  googleMapsKey: "",                          // optional, needs billing

  firebase: {
    apiKey: "AIzaSyAHQiK9OJdssWDt5YruNTAt1oDXbKhQFxI",                               // <-- PASTE THE FIREBASE apiKey BETWEEN THESE QUOTES
    authDomain: "globeaid.firebaseapp.com",
    projectId: "globeaid",
    storageBucket: "globeaid.firebasestorage.app",
    messagingSenderId: "573388626979",
    appId: "1:573388626979:web:a316232ac89ac2bff52596"
  },

  database: true                              // portal and view counter
};
