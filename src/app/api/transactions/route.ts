import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function GET(req: NextRequest) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const page = parseInt(searchParams.get("page") || "1");
  const limit = parseInt(searchParams.get("limit") || "10");
  const type = searchParams.get("type");
  const search = searchParams.get("search");

  const where: Record<string, unknown> = {
    OR: [
      { senderId: session.user.id },
      { receiverId: session.user.id },
    ],
  };

  if (type && type !== "all") {
    where.type = type;
  }

  if (search) {
    where.AND = [
      {
        OR: [
          { description: { contains: search } },
          { category: { contains: search } },
        ],
      },
    ];
  }

  const [transactions, total] = await Promise.all([
    prisma.transaction.findMany({
      where,
      include: {
        sender: { select: { firstName: true, lastName: true } },
        receiver: { select: { firstName: true, lastName: true } },
      },
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.transaction.count({ where }),
  ]);

  return NextResponse.json({
    transactions,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  });
}

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { receiverId, amount, currency, description, type, destination, fee } = body;

    if (!amount || amount <= 0) {
      return NextResponse.json(
        { error: "Invalid transaction data" },
        { status: 400 }
      );
    }

    // External send (send-by-address, bank transfer) — no receiverId
    if (!receiverId) {
      const totalDebit = amount + (fee || 0);
      const senderWallet = await prisma.wallet.findFirst({
        where: { userId: session.user.id, currency: currency || "USD" },
      });

      if (!senderWallet || senderWallet.balance < totalDebit) {
        return NextResponse.json(
          { error: "Insufficient funds" },
          { status: 400 }
        );
      }

      const transaction = await prisma.$transaction(async (tx: any) => {
        await tx.wallet.update({
          where: { id: senderWallet.id },
          data: { balance: { decrement: totalDebit } },
        });

        return tx.transaction.create({
          data: {
            type: type || "send",
            amount,
            fee: fee || 0,
            currency: currency || "USD",
            senderId: session.user.id,
            receiverId: null,
            fromWalletId: senderWallet.id,
            toWalletId: null,
            description: description || destination || "External transfer",
            status: "completed",
          },
          include: {
            sender: { select: { firstName: true, lastName: true } },
            receiver: { select: { firstName: true, lastName: true } },
          },
        });
      });

      return NextResponse.json({ transaction });
    }

    // Internal send — receiverId is present at this point
    const senderWallet = await prisma.wallet.findFirst({
      where: { userId: session.user.id, currency },
    });

    if (!senderWallet || senderWallet.balance < amount) {
      return NextResponse.json(
        { error: "Insufficient funds" },
        { status: 400 }
      );
    }

    const receiverWallet = await prisma.wallet.findFirst({
      where: { userId: receiverId, currency },
    });

    if (!receiverWallet) {
      return NextResponse.json(
        { error: "Receiver wallet not found for this currency" },
        { status: 400 }
      );
    }

    // Atomic transaction: debit sender, credit receiver, create record
    const transaction = await prisma.$transaction(async (tx: any) => {
      await tx.wallet.update({
        where: { id: senderWallet.id },
        data: { balance: { decrement: amount } },
      });

      await tx.wallet.update({
        where: { id: receiverWallet.id },
        data: { balance: { increment: amount } },
      });

      return tx.transaction.create({
        data: {
          type: "send",
          amount,
          currency,
          senderId: session.user.id,
          receiverId,
          fromWalletId: senderWallet.id,
          toWalletId: receiverWallet.id,
          description,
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
    console.error("Transaction error:", error);
    return NextResponse.json(
      { error: "Transaction failed" },
      { status: 500 }
    );
  }
}
