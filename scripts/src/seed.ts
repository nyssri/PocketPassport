import { db } from "@workspace/db";
import { tripsTable, activitiesTable, documentsTable } from "@workspace/db/schema";

async function seed() {
  console.log("Seeding database...");

  const [trip] = await db.insert(tripsTable).values({
    destination: "Tokyo",
    country: "Japan",
    startDate: "2025-03-15",
    endDate: "2025-03-22",
    imageUrl: "/images/tokyo-hero.png",
    status: "active",
  }).returning();

  console.log(`Created trip: ${trip.destination} (id: ${trip.id})`);

  await db.insert(activitiesTable).values([
    { tripId: trip.id, title: "Tsukiji Outer Market Tour", date: "2025-03-19", startTime: "10:00 AM", endTime: "12:30 PM", location: "Tsukiji, Tokyo", description: "Explore the famous outer market", status: "active", dayNumber: 5 },
    { tripId: trip.id, title: "TeamLab Borderless", date: "2025-03-19", startTime: "2:00 PM", endTime: "5:00 PM", location: "Odaiba, Tokyo", description: "Immersive digital art museum", status: "upcoming", dayNumber: 5 },
    { tripId: trip.id, title: "Shibuya Night Walk", date: "2025-03-19", startTime: "7:00 PM", endTime: "9:30 PM", location: "Shibuya, Tokyo", description: "Evening stroll through Shibuya", status: "upcoming", dayNumber: 5 },
    { tripId: trip.id, title: "Senso-ji Temple Visit", date: "2025-03-20", startTime: "9:00 AM", endTime: "11:00 AM", location: "Asakusa, Tokyo", description: "Visit Tokyo's oldest temple", status: "upcoming", dayNumber: 6 },
    { tripId: trip.id, title: "Akihabara Electronics", date: "2025-03-20", startTime: "1:00 PM", endTime: "4:00 PM", location: "Akihabara, Tokyo", description: "Browse electronics and anime shops", status: "upcoming", dayNumber: 6 },
    { tripId: trip.id, title: "Meiji Shrine", date: "2025-03-16", startTime: "9:00 AM", endTime: "11:00 AM", location: "Harajuku, Tokyo", description: "Peaceful Shinto shrine in forest", status: "completed", dayNumber: 2 },
    { tripId: trip.id, title: "Harajuku Shopping", date: "2025-03-16", startTime: "12:00 PM", endTime: "3:00 PM", location: "Harajuku, Tokyo", description: "Takeshita Street shopping", status: "completed", dayNumber: 2 },
  ]);

  console.log("Created activities");

  await db.insert(documentsTable).values([
    { tripId: trip.id, title: "Passport validity", category: "visa", completed: true, statusLabel: "Valid until 2028", statusType: "success" },
    { tripId: trip.id, title: "Japan tourist visa", category: "visa", completed: true, statusLabel: "Approved", statusType: "success" },
    { tripId: trip.id, title: "Transit visa (Seoul)", category: "visa", completed: false, statusLabel: "Pending", statusType: "warning" },
    { tripId: trip.id, title: "Travel insurance", category: "insurance", completed: true, statusLabel: "Covered", statusType: "success" },
    { tripId: trip.id, title: "Japanese Encephalitis", category: "vaccination", completed: true, statusLabel: "Done", statusType: "success" },
    { tripId: trip.id, title: "Hepatitis A", category: "vaccination", completed: true, statusLabel: "Done", statusType: "success" },
    { tripId: trip.id, title: "COVID-19 booster", category: "vaccination", completed: true, statusLabel: "Not needed", statusType: "neutral" },
    { tripId: trip.id, title: "Flight tickets", category: "booking", completed: true, statusLabel: "Confirmed", statusType: "success" },
    { tripId: trip.id, title: "Hotel reservation", category: "booking", completed: true, statusLabel: "Confirmed", statusType: "success" },
    { tripId: trip.id, title: "Rail pass", category: "booking", completed: false, statusLabel: "Pending", statusType: "warning" },
    { tripId: trip.id, title: "Power adapter", category: "other", completed: true, statusLabel: "Packed", statusType: "success" },
    { tripId: trip.id, title: "Portable WiFi", category: "other", completed: true, statusLabel: "Reserved", statusType: "success" },
  ]);

  console.log("Created documents");
  console.log("Seed complete!");
  process.exit(0);
}

seed().catch(console.error);
