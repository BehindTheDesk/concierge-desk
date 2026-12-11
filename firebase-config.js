// Zugangsdaten des Firebase-Projekts (öffentlich, kein Geheimnis: geschützt wird über Login und Regeln).
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyDL7YhOVTiqQU50z0aYEQjeTEsnAnsxgm8",
  authDomain: "concierge-tool.firebaseapp.com",
  projectId: "concierge-tool",
  storageBucket: "concierge-tool.firebasestorage.app",
  messagingSenderId: "896993166892",
  appId: "1:896993166892:web:e1e84d7d55b5f9ca5f3389"
};
// Admins (dürfen Kollegen freischalten und Daten importieren), als SHA-256 der E-Mail in Kleinbuchstaben,
// damit die Adresse hier nicht im Klartext steht. Muss zur Admin-Adresse in den Firestore-Regeln passen.
window.CD_ADMINS = [];
window.CD_ADMIN_HASHES = ["61ed2ae81fc78b20d2c46d1fe8afa236dc09bbf82e62d9970f33e2c29b8f0387"];
