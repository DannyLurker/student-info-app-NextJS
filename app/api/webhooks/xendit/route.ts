import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const callbackToken = req.headers.get("x-callback-token");

  // Verifikasi apakah benar dari Xendit
  if (callbackToken !== process.env.XENDIT_CALLBACK_TOKEN) {
    return new Response("Unauthorized", { status: 401 });
  }

  // Logika saat pembayaran lunas
  if (body.status === "PAID") {
    const externalId = body.external_id;
    console.log(`Pesanan ${externalId} telah LUNAS!`);

    // UPDATE DATABASE KAMU DI SINI
    // Contoh: await db.booking.update({ where: { id: externalId }, data: { status: "PAID" }})
  }

  return NextResponse.json({ status: "OK" });
}
