import { sendWhatsApp } from "@/lib/whatsapp";

export async function POST() {
  console.log("🔥 ENTROU NA ROTA /api/sms");

  try {
    await sendWhatsApp(
      "+244934944700",
      "Teste WhatsApp pelo Netcare"
    );

    console.log("✅ WhatsApp enviado");

    return Response.json({
      success: true,
    });

  } catch (error: any) {
    console.error("❌ Erro:", error);

    return Response.json(
      {
        success: false,
        message: error.message,
        code: error.code,
      },
      { status: 500 }
    );
  }
}
