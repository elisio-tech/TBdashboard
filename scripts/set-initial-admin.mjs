import { cert, getApp, getApps, initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";

const email = process.argv[2];

if (!email) {
  throw new Error("Use: npm run bootstrap:admin -- admina@gmail.com");
}

const { FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, FIREBASE_PRIVATE_KEY } =
  process.env;

if (!FIREBASE_PROJECT_ID || !FIREBASE_CLIENT_EMAIL || !FIREBASE_PRIVATE_KEY) {
  throw new Error("As credenciais FIREBASE_* devem estar configuradas no .env.");
}

const app = getApps().length
  ? getApp()
  : initializeApp({
      credential: cert({
        projectId: FIREBASE_PROJECT_ID,
        clientEmail: FIREBASE_CLIENT_EMAIL,
        privateKey: FIREBASE_PRIVATE_KEY.replace(/\\n/g, "\n"),
      }),
    });

const auth = getAuth(app);
const user = await auth.getUserByEmail(email);

await auth.setCustomUserClaims(user.uid, {
  ...user.customClaims,
  role: "admin",
});

console.log(`Role admin definida para ${email} (${user.uid}).`);
