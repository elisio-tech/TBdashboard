import { FirebaseError } from "firebase/app";

const firebaseErrors: Record<string, string> = {
  // Authentication
  "auth/invalid-credential": "Email ou palavra-passe incorretos.",
  "auth/wrong-password": "Email ou palavra-passe incorretos.",
  "auth/user-not-found": "Utilizador não encontrado.",
  "auth/invalid-email": "O email informado é inválido.",
  "auth/email-already-in-use": "Este email já está em uso.",
  "auth/weak-password":
    "A palavra-passe deve ter pelo menos 6 caracteres.",
  "auth/user-disabled": "Esta conta foi desativada.",
  "auth/requires-recent-login":
    "Faça login novamente para continuar.",
  "auth/too-many-requests":
    "Muitas tentativas. Aguarde alguns minutos e tente novamente.",
  "auth/network-request-failed":
    "Sem ligação à internet. Verifique a sua conexão.",
  "auth/operation-not-allowed":
    "Este método de autenticação não está disponível.",
  "auth/popup-closed-by-user":
    "A janela de autenticação foi fechada.",
  "auth/popup-blocked":
    "O navegador bloqueou a janela de autenticação.",
  "auth/cancelled-popup-request":
    "A autenticação foi cancelada.",

  // Firestore
  "permission-denied":
    "Não tem permissão para executar esta operação.",
  unavailable:
    "O serviço está temporariamente indisponível.",
  "deadline-exceeded":
    "A operação demorou demasiado tempo. Tente novamente.",
  "resource-exhausted":
    "Limite de utilização atingido. Tente novamente mais tarde.",
  aborted:
    "A operação foi interrompida. Tente novamente.",
  cancelled:
    "A operação foi cancelada.",
  "already-exists":
    "O recurso já existe.",
  "not-found":
    "O recurso solicitado não foi encontrado.",
  "failed-precondition":
    "A operação não pode ser executada no momento.",
  "data-loss":
    "Ocorreu uma perda de dados inesperada.",
  internal:
    "Ocorreu um erro interno. Tente novamente.",
  unknown:
    "Ocorreu um erro desconhecido.",
};

export function getFirebaseErrorMessage(error: unknown): string {
  // Firebase Admin errors are not instances of FirebaseError, but both SDKs
  // expose the error code in the same format.
  const code =
    error instanceof FirebaseError ||
    (typeof error === "object" && error !== null && "code" in error)
      ? (error as { code?: unknown }).code
      : undefined;

  if (typeof code === "string" && firebaseErrors[code]) {
    return firebaseErrors[code];
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "Ocorreu um erro inesperado. Tente novamente.";
}
