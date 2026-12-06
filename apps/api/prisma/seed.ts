import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";

const connectionString = process.env.DATABASE_URL;
if (!connectionString)
  throw new Error("DATABASE_URL is required to seed Tripzo");
const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString }),
});

async function main() {
  const traveller = await prisma.user.upsert({
    where: { email: "demo.traveller@tripzo.local" },
    update: { displayName: "Aanya — Demo Traveller" },
    create: {
      email: "demo.traveller@tripzo.local",
      displayName: "Aanya — Demo Traveller",
    },
  });

  const jaipur = await prisma.destination.upsert({
    where: { slug: "jaipur" },
    update: { published: true },
    create: {
      slug: "jaipur",
      name: "Jaipur",
      countryCode: "IN",
      summary: "Pink-city architecture, craft, and food.",
      published: true,
    },
  });

  await prisma.destination.upsert({
    where: { slug: "udaipur" },
    update: { published: true },
    create: {
      slug: "udaipur",
      name: "Udaipur",
      countryCode: "IN",
      summary: "Lake palaces and slow mornings.",
      published: true,
    },
  });

  const hotel = await prisma.hotel.upsert({
    where: { slug: "saffron-courtyard" },
    update: { destinationId: jaipur.id },
    create: {
      destinationId: jaipur.id,
      slug: "saffron-courtyard",
      name: "Saffron Courtyard",
      description: "Illustrative Phase 1 boutique-stay inventory.",
    },
  });

  let room = await prisma.roomType.findFirst({
    where: { hotelId: hotel.id, name: "Courtyard King" },
  });
  room ??= await prisma.roomType.create({
    data: { hotelId: hotel.id, name: "Courtyard King", capacity: 2 },
  });

  const inventoryDate = new Date("2027-01-12T00:00:00.000Z");
  const inventory = await prisma.inventory.findFirst({
    where: { roomTypeId: room.id, date: inventoryDate },
  });
  if (!inventory) {
    await prisma.inventory.create({
      data: {
        type: "HOTEL_ROOM",
        date: inventoryDate,
        capacity: 8,
        remaining: 6,
        priceMinor: 845000,
        roomTypeId: room.id,
      },
    });
  }

  const existingTrip = await prisma.trip.findFirst({
    where: { userId: traveller.id, title: "Rajasthan in January" },
  });
  if (!existingTrip) {
    await prisma.trip.create({
      data: {
        userId: traveller.id,
        title: "Rajasthan in January",
        startsOn: new Date("2027-01-12T00:00:00.000Z"),
        endsOn: new Date("2027-01-16T00:00:00.000Z"),
        itinerary: { status: "demo", stops: ["Jaipur", "Udaipur"] },
      },
    });
  }
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
