import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawn } from "node:child_process";

const { FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, FIREBASE_PRIVATE_KEY } =
  process.env;

if (!FIREBASE_PROJECT_ID || !FIREBASE_CLIENT_EMAIL || !FIREBASE_PRIVATE_KEY) {
  throw new Error("As credenciais FIREBASE_* devem estar configuradas no .env.");
}

const temporaryDirectory = await mkdtemp(join(tmpdir(), "netcare-firebase-"));
const credentialsPath = join(temporaryDirectory, "service-account.json");

await writeFile(
  credentialsPath,
  JSON.stringify({
    type: "service_account",
    project_id: FIREBASE_PROJECT_ID,
    client_email: FIREBASE_CLIENT_EMAIL,
    private_key: FIREBASE_PRIVATE_KEY.replace(/\\n/g, "\n"),
    token_uri: "https://oauth2.googleapis.com/token",
  }),
  { mode: 0o600 },
);

try {
  const firebase = process.platform === "win32" ? "firebase.cmd" : "firebase";
  const child = spawn(
    firebase,
    ["deploy", "--only", "firestore:rules", "--project", FIREBASE_PROJECT_ID],
    {
      env: {
        ...process.env,
        GOOGLE_APPLICATION_CREDENTIALS: credentialsPath,
      },
      stdio: "inherit",
    },
  );

  const exitCode = await new Promise((resolve, reject) => {
    child.once("error", reject);
    child.once("exit", resolve);
  });

  if (exitCode !== 0) {
    process.exitCode = exitCode ?? 1;
  }
} finally {
  await rm(temporaryDirectory, { force: true, recursive: true });
}
