import twilio from "twilio";

const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

export async function sendWhatsApp(
  to: string,
  message: string
) {
  console.log({
    whatsappFrom: process.env.TWILIO_WHATSAPP_FROM,
    sid: process.env.TWILIO_ACCOUNT_SID ? "OK" : "FALTOU",
  });
  console.log("FROM:", process.env.TWILIO_WHATSAPP_FROM);

  return await client.messages.create({
    from: process.env.TWILIO_WHATSAPP_FROM,
    to: `whatsapp:${to}`,
    body: message,
  });
}
