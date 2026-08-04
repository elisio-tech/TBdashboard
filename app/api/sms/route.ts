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

  } catch (error: unknown) {
    console.error("❌ Erro:", error);

    // Trata o erro de forma segura verificando se é uma instância de Error
    if (error instanceof Error) {
      return Response.json(
        {
          success: false,
          message: error.message,
          // Caso a sua API retorne um erro customizado com propriedade 'code'
          code: (error as Error & { code?: string | number }).code ?? "UNKNOWN_ERROR",
        },
        { status: 500 }
      );
    }

    // Fallback caso o erro lançado seja uma string ou objeto genérico
    return Response.json(
      {
        success: false,
        message: "Ocorreu um erro inesperado.",
      },
      { status: 500 }
    );
  }
}
