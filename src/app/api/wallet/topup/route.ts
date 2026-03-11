import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { amount, currency } = await req.json();
    const cur = currency || "USD";

    if (!amount || amount <= 0) {
      return NextResponse.json(
        { error: "Invalid amount" },
        { status: 400 }
      );
    }

    const wallet = await prisma.wallet.findFirst({
      where: { userId: session.user.id, currency: cur },
    });

    if (!wallet) {
      return NextResponse.json(
        { error: "Wallet not found" },
        { status: 404 }
      );
    }

    const transaction = await prisma.$transaction(async (tx: any) => {
      await tx.wallet.update({
        where: { id: wallet.id },
        data: { balance: { increment: amount } },
      });

      return tx.transaction.create({
        data: {
          type: "topup",
          amount,
          currency: cur,
          senderId: null,
          receiverId: session.user.id,
          fromWalletId: null,
          toWalletId: wallet.id,
          description: "Quick Top-Up",
          status: "completed",
        },
        include: {
          sender: { select: { firstName: true, lastName: true } },
          receiver: { select: { firstName: true, lastName: true } },
        },
      });
    });

    return NextResponse.json({ transaction });
  } catch (error) {
    console.error("Top-up error:", error);
    return NextResponse.json(
      { error: "Top-up failed" },
      { status: 500 }
    );
  }
}
