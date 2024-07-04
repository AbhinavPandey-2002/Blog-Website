/*import firebase from 'firebase/app';
import 'firebase/firestore';
let firebaseConfig = {
    apiKey: "AIzaSyCXCNRxOGxKbD-iNU7nxMSqRzZVHZMVKyA",
    authDomain: "blogging-website-146cd.firebaseapp.com",
    projectId: "blogging-website-146cd",
    storageBucket: "blogging-website-146cd.appspot.com",
    messagingSenderId: "1064739160619",
    appId: "1:1064739160619:web:c5952fbbfc06ab410a606e"
  };
  
  // Initialize Firebase
  //const app = initializeApp(firebaseConfig);
  firebase.initializeApp(firebaseConfig);

  
  let db = firebase.firestore();

 // export { db };
 */
// firebase.js
var firebaseConfig = {
  apiKey: "AIzaSyCXCNRxOGxKbD-iNU7nxMSqRzZVHZMVKyA",
  authDomain: "blogging-website-146cd.firebaseapp.com",
  projectId: "blogging-website-146cd",
  storageBucket: "blogging-website-146cd.appspot.com",
  messagingSenderId: "1064739160619",
  appId: "1:1064739160619:web:c5952fbbfc06ab410a606e"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
var db = firebase.firestore();
var storage = firebase.storage();
let auth = firebase.auth();

// Check if Firebase is initialized
if (firebase.apps.length) {
  console.log("yes");
}


const logoutUser = () => {
  auth.signOut();
  location.reload();
}


