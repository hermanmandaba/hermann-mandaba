import { NextRequest, NextResponse } from "next/server";
import { contactSchema } from "@/lib/schema";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Validate with Zod
    const result = contactSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Données invalides",
          errors: result.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { name, email, subject, message, budget } = result.data;

    // Here you would integrate your email service (e.g., Resend, SendGrid, Nodemailer)
    // Example with a hypothetical email service:
    // await sendEmail({ to: "hello@hermann.dev", from: email, name, subject, message, budget });

    console.log("New contact form submission:", { name, email, subject, budget });

    return NextResponse.json(
      {
        success: true,
        message: "Message envoyé avec succès !",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { success: false, message: "Erreur serveur interne" },
      { status: 500 }
    );
  }
}
