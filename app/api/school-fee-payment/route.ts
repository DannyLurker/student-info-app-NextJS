import xenditClient from "@/lib/xendit";
import { randomUUID } from "crypto";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { amount, email, description } = await req.json();

    const result = await xenditClient.Invoice.createInvoice({
      data: {
        externalId: `invoice-${randomUUID()}`,
        amount,
        description,
        customer: {
          email,
          givenNames: "Danny",
          surname: "Jr",
          mobileNumber: "08123111321",
          addresses: [{ country: "Indonesia" }],
        },
        customerNotificationPreference: {
          invoiceCreated: ["email"],
          invoicePaid: ["email"],
        },
        successRedirectUrl: "http://localhost:3000/payment-success",
        failureRedirectUrl: "http://localhost:3000/payment-failed",
        currency: "IDR",
      },
    });

    return NextResponse.json({ url: result.invoiceUrl });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
