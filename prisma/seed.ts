import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { hash } from "bcryptjs";

const prisma = new PrismaClient({
  datasourceUrl: process.env.DATABASE_URL,
});

async function main() {
  // Clean existing data
  await prisma.transaction.deleteMany();
  await prisma.contact.deleteMany();
  await prisma.session.deleteMany();
  await prisma.wallet.deleteMany();
  await prisma.user.deleteMany();

  // Create demo user
  const passwordHash = await hash("password123", 12);

  const alice = await prisma.user.create({
    data: {
      email: "alice@beampay.com",
      passwordHash,
      firstName: "Alice",
      lastName: "Johnson",
      primaryCurrency: "USD",
    },
  });

  const bob = await prisma.user.create({
    data: {
      email: "bob@beampay.com",
      passwordHash,
      firstName: "Bob",
      lastName: "Smith",
      primaryCurrency: "EUR",
    },
  });

  const charlie = await prisma.user.create({
    data: {
      email: "charlie@beampay.com",
      passwordHash,
      firstName: "Charlie",
      lastName: "Brown",
      primaryCurrency: "GBP",
    },
  });

  const diana = await prisma.user.create({
    data: {
      email: "diana@beampay.com",
      passwordHash,
      firstName: "Diana",
      lastName: "Prince",
      primaryCurrency: "USD",
    },
  });

  // Create wallets for Alice
  const aliceUSD = await prisma.wallet.create({
    data: {
      userId: alice.id,
      currency: "USD",
      balance: 12450.5,
      isDefault: true,
      cardNumber: "4532015112830366",
      cardExpiry: "12/27",
    },
  });

  const aliceEUR = await prisma.wallet.create({
    data: {
      userId: alice.id,
      currency: "EUR",
      balance: 3200.75,
      cardNumber: "4532015112830377",
      cardExpiry: "06/28",
    },
  });

  const aliceGBP = await prisma.wallet.create({
    data: {
      userId: alice.id,
      currency: "GBP",
      balance: 1850.0,
    },
  });

  // Wallets for Bob
  const bobEUR = await prisma.wallet.create({
    data: {
      userId: bob.id,
      currency: "EUR",
      balance: 8500.0,
      isDefault: true,
      cardNumber: "4532015112830388",
      cardExpiry: "03/27",
    },
  });

  const bobUSD = await prisma.wallet.create({
    data: {
      userId: bob.id,
      currency: "USD",
      balance: 2100.0,
    },
  });

  // Wallets for Charlie
  const charlieGBP = await prisma.wallet.create({
    data: {
      userId: charlie.id,
      currency: "GBP",
      balance: 5300.0,
      isDefault: true,
    },
  });

  // Wallets for Diana
  const dianaUSD = await prisma.wallet.create({
    data: {
      userId: diana.id,
      currency: "USD",
      balance: 9200.0,
      isDefault: true,
    },
  });

  // Create contacts for Alice
  await prisma.contact.createMany({
    data: [
      { userId: alice.id, contactId: bob.id, nickname: "Bobby", favorite: true },
      { userId: alice.id, contactId: charlie.id, favorite: true },
      { userId: alice.id, contactId: diana.id },
    ],
  });

  // Create transactions
  const now = new Date();

  // Recent transactions for Alice - realistic everyday items
  const txData = [
    // Today
    {
      type: "topup",
      amount: 500,
      currency: "USD",
      receiverId: alice.id,
      toWalletId: aliceUSD.id,
      category: "salary",
      description: "Top Up from BCA",
      createdAt: new Date(now.getTime() - 1 * 60 * 60 * 1000),
    },
    {
      type: "send",
      amount: 12.99,
      currency: "USD",
      senderId: alice.id,
      receiverId: null,
      fromWalletId: aliceUSD.id,
      toWalletId: null,
      category: "entertainment",
      description: "Netflix Subscription",
      createdAt: new Date(now.getTime() - 3 * 60 * 60 * 1000),
    },
    {
      type: "send",
      amount: 45.5,
      currency: "USD",
      senderId: alice.id,
      receiverId: null,
      fromWalletId: aliceUSD.id,
      toWalletId: null,
      category: "bills",
      description: "Electricity Bill - PLN",
      createdAt: new Date(now.getTime() - 6 * 60 * 60 * 1000),
    },
    // Yesterday
    {
      type: "send",
      amount: 8.5,
      currency: "USD",
      senderId: alice.id,
      receiverId: null,
      fromWalletId: aliceUSD.id,
      toWalletId: null,
      category: "food",
      description: "Starbucks Coffee",
      createdAt: new Date(now.getTime() - 20 * 60 * 60 * 1000),
    },
    {
      type: "receive",
      amount: 2500,
      currency: "USD",
      senderId: bob.id,
      receiverId: alice.id,
      fromWalletId: bobUSD.id,
      toWalletId: aliceUSD.id,
      category: "salary",
      description: "Salary - March",
      createdAt: new Date(now.getTime() - 24 * 60 * 60 * 1000),
    },
    {
      type: "send",
      amount: 35,
      currency: "USD",
      senderId: alice.id,
      receiverId: null,
      fromWalletId: aliceUSD.id,
      toWalletId: null,
      category: "transport",
      description: "Grab Ride - Airport",
      createdAt: new Date(now.getTime() - 28 * 60 * 60 * 1000),
    },
    // 2 days ago
    {
      type: "send",
      amount: 150,
      currency: "USD",
      senderId: alice.id,
      receiverId: diana.id,
      fromWalletId: aliceUSD.id,
      toWalletId: dianaUSD.id,
      category: "food",
      description: "Dinner Split",
      createdAt: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000),
    },
    {
      type: "send",
      amount: 89.9,
      currency: "USD",
      senderId: alice.id,
      receiverId: null,
      fromWalletId: aliceUSD.id,
      toWalletId: null,
      category: "shopping",
      description: "Tokopedia - Headphones",
      createdAt: new Date(now.getTime() - 2.5 * 24 * 60 * 60 * 1000),
    },
    // 3 days ago
    {
      type: "topup",
      amount: 1000,
      currency: "USD",
      receiverId: alice.id,
      toWalletId: aliceUSD.id,
      description: "Top Up from Mandiri",
      createdAt: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000),
    },
    {
      type: "send",
      amount: 25,
      currency: "USD",
      senderId: alice.id,
      receiverId: null,
      fromWalletId: aliceUSD.id,
      toWalletId: null,
      category: "bills",
      description: "Internet - IndiHome",
      createdAt: new Date(now.getTime() - 3.5 * 24 * 60 * 60 * 1000),
    },
    // 4 days ago
    {
      type: "send",
      amount: 5.99,
      currency: "USD",
      senderId: alice.id,
      receiverId: null,
      fromWalletId: aliceUSD.id,
      toWalletId: null,
      category: "entertainment",
      description: "Spotify Premium",
      createdAt: new Date(now.getTime() - 4 * 24 * 60 * 60 * 1000),
    },
    {
      type: "send",
      amount: 62,
      currency: "USD",
      senderId: alice.id,
      receiverId: null,
      fromWalletId: aliceUSD.id,
      toWalletId: null,
      category: "food",
      description: "GoFood - Pizza Hut",
      createdAt: new Date(now.getTime() - 4.3 * 24 * 60 * 60 * 1000),
    },
    // 5 days ago
    {
      type: "exchange",
      amount: 500,
      currency: "USD",
      convertedAmount: 460,
      convertedCurrency: "EUR",
      senderId: alice.id,
      receiverId: alice.id,
      fromWalletId: aliceUSD.id,
      toWalletId: aliceEUR.id,
      fee: 2.5,
      description: "USD to EUR",
      createdAt: new Date(now.getTime() - 5 * 24 * 60 * 60 * 1000),
    },
    {
      type: "send",
      amount: 200,
      currency: "EUR",
      senderId: alice.id,
      receiverId: bob.id,
      fromWalletId: aliceEUR.id,
      toWalletId: bobEUR.id,
      category: "transport",
      description: "Flight Tickets Share",
      createdAt: new Date(now.getTime() - 5.5 * 24 * 60 * 60 * 1000),
    },
    // 6-7 days ago
    {
      type: "receive",
      amount: 750,
      currency: "USD",
      senderId: diana.id,
      receiverId: alice.id,
      fromWalletId: dianaUSD.id,
      toWalletId: aliceUSD.id,
      category: "salary",
      description: "Freelance Payment",
      createdAt: new Date(now.getTime() - 6 * 24 * 60 * 60 * 1000),
    },
    {
      type: "send",
      amount: 42,
      currency: "USD",
      senderId: alice.id,
      receiverId: null,
      fromWalletId: aliceUSD.id,
      toWalletId: null,
      category: "bills",
      description: "Water Bill - PDAM",
      createdAt: new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000),
    },
  ];

  for (const tx of txData) {
    await prisma.transaction.create({ data: tx });
  }

  console.log("Seed completed successfully!");
  console.log(`Created users: alice@beampay.com, bob@beampay.com, charlie@beampay.com, diana@beampay.com`);
  console.log(`Password for all: password123`);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
