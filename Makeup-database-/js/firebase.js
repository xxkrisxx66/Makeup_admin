// Replace these placeholder values with your Firebase project's web app config.
// Firebase Console > Project settings > General > Your apps > SDK setup and configuration.
const firebaseConfig = {
  apiKey: "AIzaSyD1MAp5slk4URsEFMoE67MI0wE_7_wDxxU",
  authDomain: "dynamic-website-2eee7.firebaseapp.com",
  databaseURL: "https://dynamic-website-2eee7-default-rtdb.firebaseio.com",
  projectId: "dynamic-website-2eee7",
  storageBucket: "dynamic-website-2eee7.firebasestorage.app",
  messagingSenderId: "287854380979",
  appId: "1:287854380979:web:61103971e434a0551badc6"
};

if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

const database = firebase.database();
const auth = firebase.auth();
