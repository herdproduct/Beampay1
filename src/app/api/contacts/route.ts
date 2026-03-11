import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function GET() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const contacts = await prisma.contact.findMany({
    where: { userId: session.user.id },
    include: {
      contact: {
        select: {
          id: true,
          email: true,
          firstName: true,
          lastName: true,
          avatarUrl: true,
        },
      },
    },
    orderBy: [{ favorite: "desc" }, { createdAt: "desc" }],
  });

  return NextResponse.json({ contacts });
}

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { email } = await req.json();
    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }

    const contactUser = await prisma.user.findUnique({ where: { email } });
    if (!contactUser) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    if (contactUser.id === session.user.id) {
      return NextResponse.json(
        { error: "Cannot add yourself" },
        { status: 400 }
      );
    }

    const existing = await prisma.contact.findUnique({
      where: {
        userId_contactId: {
          userId: session.user.id,
          contactId: contactUser.id,
        },
      },
    });

    if (existing) {
      return NextResponse.json(
        { error: "Contact already exists" },
        { status: 409 }
      );
    }

    const contact = await prisma.contact.create({
      data: {
        userId: session.user.id,
        contactId: contactUser.id,
      },
      include: {
        contact: {
          select: {
            id: true,
            email: true,
            firstName: true,
            lastName: true,
            avatarUrl: true,
          },
        },
      },
    });

    return NextResponse.json({ contact });
  } catch (error) {
    console.error("Add contact error:", error);
    return NextResponse.json(
      { error: "Failed to add contact" },
      { status: 500 }
    );
  }
}
