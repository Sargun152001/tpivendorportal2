importScripts('https://www.gstatic.com/firebasejs/8.1.1/firebase-app.js');
importScripts('https://www.gstatic.com/firebasejs/8.1.1/firebase-messaging.js');

try {
  // Initialize Firebase
  firebase.initializeApp({
    apiKey: "AIzaSyCP9uhrTJneH_OTqZYjuT_VKkJ_iwerBfA",
    authDomain: "slcm-notifications.firebaseapp.com",
    projectId: "slcm-notifications",
    storageBucket: "slcm-notifications.appspot.com",
    messagingSenderId: "94702624389",
    appId: "1:94702624389:web:b7e89e9f70c16731ef13ec"
  });

  const messaging = firebase.messaging();
} catch (err) {
  console.error(err);
}