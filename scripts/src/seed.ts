import { db } from "@workspace/db";
import { tripsTable, activitiesTable, documentsTable } from "@workspace/db/schema";

async function seed() {
  console.log("Seeding database...");

  const [tokyoTrip] = await db.insert(tripsTable).values({
    destination: "Tokyo",
    country: "Japan",
    startDate: "2025-03-15",
    endDate: "2025-03-22",
    imageUrl: "/images/tokyo-hero.png",
    status: "active",
  }).returning();

  console.log(`Created trip: ${tokyoTrip.destination} (id: ${tokyoTrip.id})`);

  await db.insert(activitiesTable).values([
    { tripId: tokyoTrip.id, title: "Tsukiji Outer Market Tour", date: "2025-03-19", startTime: "10:00 AM", endTime: "12:30 PM", location: "Tsukiji, Tokyo", description: "Explore the famous outer market", status: "active", dayNumber: 5 },
    { tripId: tokyoTrip.id, title: "TeamLab Borderless", date: "2025-03-19", startTime: "2:00 PM", endTime: "5:00 PM", location: "Odaiba, Tokyo", description: "Immersive digital art museum", status: "upcoming", dayNumber: 5 },
    { tripId: tokyoTrip.id, title: "Shibuya Night Walk", date: "2025-03-19", startTime: "7:00 PM", endTime: "9:30 PM", location: "Shibuya, Tokyo", description: "Evening stroll through Shibuya", status: "upcoming", dayNumber: 5 },
    { tripId: tokyoTrip.id, title: "Senso-ji Temple Visit", date: "2025-03-20", startTime: "9:00 AM", endTime: "11:00 AM", location: "Asakusa, Tokyo", description: "Visit Tokyo's oldest temple", status: "upcoming", dayNumber: 6 },
    { tripId: tokyoTrip.id, title: "Akihabara Electronics", date: "2025-03-20", startTime: "1:00 PM", endTime: "4:00 PM", location: "Akihabara, Tokyo", description: "Browse electronics and anime shops", status: "upcoming", dayNumber: 6 },
    { tripId: tokyoTrip.id, title: "Meiji Shrine", date: "2025-03-16", startTime: "9:00 AM", endTime: "11:00 AM", location: "Harajuku, Tokyo", description: "Peaceful Shinto shrine in forest", status: "completed", dayNumber: 2 },
    { tripId: tokyoTrip.id, title: "Harajuku Shopping", date: "2025-03-16", startTime: "12:00 PM", endTime: "3:00 PM", location: "Harajuku, Tokyo", description: "Takeshita Street shopping", status: "completed", dayNumber: 2 },
  ]);

  console.log("Created Tokyo activities");

  await db.insert(documentsTable).values([
    { tripId: tokyoTrip.id, title: "Passport validity", category: "visa", completed: true, statusLabel: "Valid until 2028", statusType: "success" },
    { tripId: tokyoTrip.id, title: "Japan tourist visa", category: "visa", completed: true, statusLabel: "Approved", statusType: "success" },
    { tripId: tokyoTrip.id, title: "Transit visa (Seoul)", category: "visa", completed: false, statusLabel: "Pending", statusType: "warning" },
    { tripId: tokyoTrip.id, title: "Travel insurance", category: "insurance", completed: true, statusLabel: "Covered", statusType: "success" },
    { tripId: tokyoTrip.id, title: "Japanese Encephalitis", category: "vaccination", completed: true, statusLabel: "Done", statusType: "success" },
    { tripId: tokyoTrip.id, title: "Hepatitis A", category: "vaccination", completed: true, statusLabel: "Done", statusType: "success" },
    { tripId: tokyoTrip.id, title: "COVID-19 booster", category: "vaccination", completed: true, statusLabel: "Not needed", statusType: "neutral" },
    { tripId: tokyoTrip.id, title: "Flight tickets", category: "booking", completed: true, statusLabel: "Confirmed", statusType: "success" },
    { tripId: tokyoTrip.id, title: "Hotel reservation", category: "booking", completed: true, statusLabel: "Confirmed", statusType: "success" },
    { tripId: tokyoTrip.id, title: "Rail pass", category: "booking", completed: false, statusLabel: "Pending", statusType: "warning" },
    { tripId: tokyoTrip.id, title: "Power adapter", category: "other", completed: true, statusLabel: "Packed", statusType: "success" },
    { tripId: tokyoTrip.id, title: "Portable WiFi", category: "other", completed: true, statusLabel: "Reserved", statusType: "success" },
  ]);

  console.log("Created Tokyo documents");

  const [baliTrip] = await db.insert(tripsTable).values({
    destination: "Bali",
    country: "Indonesia",
    startDate: "2025-05-01",
    endDate: "2025-05-10",
    imageUrl: "/images/tokyo-hero.png",
    status: "planning",
  }).returning();

  console.log(`Created trip: ${baliTrip.destination} (id: ${baliTrip.id})`);

  await db.insert(activitiesTable).values([
    { tripId: baliTrip.id, title: "Ubud Monkey Forest", date: "2025-05-02", startTime: "9:00 AM", endTime: "11:30 AM", location: "Ubud, Bali", description: "Walk through the sacred monkey sanctuary", status: "upcoming", dayNumber: 2 },
    { tripId: baliTrip.id, title: "Tegallalang Rice Terraces", date: "2025-05-02", startTime: "1:00 PM", endTime: "3:30 PM", location: "Tegallalang, Bali", description: "Iconic terraced rice paddies", status: "upcoming", dayNumber: 2 },
    { tripId: baliTrip.id, title: "Uluwatu Temple Sunset", date: "2025-05-03", startTime: "4:00 PM", endTime: "7:00 PM", location: "Uluwatu, Bali", description: "Clifftop temple with Kecak fire dance at sunset", status: "upcoming", dayNumber: 3 },
    { tripId: baliTrip.id, title: "Seminyak Beach Day", date: "2025-05-04", startTime: "10:00 AM", endTime: "4:00 PM", location: "Seminyak, Bali", description: "Beach clubs, surfing, and sunset", status: "upcoming", dayNumber: 4 },
    { tripId: baliTrip.id, title: "Mt. Batur Sunrise Trek", date: "2025-05-05", startTime: "2:00 AM", endTime: "9:00 AM", location: "Kintamani, Bali", description: "Volcano sunrise hike with breakfast at the top", status: "upcoming", dayNumber: 5 },
    { tripId: baliTrip.id, title: "Tirta Empul Water Temple", date: "2025-05-06", startTime: "8:00 AM", endTime: "10:30 AM", location: "Tampaksiring, Bali", description: "Sacred purification temple with holy spring water", status: "upcoming", dayNumber: 6 },
  ]);

  console.log("Created Bali activities");

  await db.insert(documentsTable).values([
    { tripId: baliTrip.id, title: "Passport validity", category: "visa", completed: true, statusLabel: "Valid until 2028", statusType: "success" },
    { tripId: baliTrip.id, title: "Indonesia VOA (Visa on Arrival)", category: "visa", completed: false, statusLabel: "Get at airport", statusType: "warning" },
    { tripId: baliTrip.id, title: "Travel insurance", category: "insurance", completed: false, statusLabel: "Not yet", statusType: "warning" },
    { tripId: baliTrip.id, title: "Hepatitis A & B", category: "vaccination", completed: true, statusLabel: "Done", statusType: "success" },
    { tripId: baliTrip.id, title: "Typhoid", category: "vaccination", completed: false, statusLabel: "Recommended", statusType: "warning" },
    { tripId: baliTrip.id, title: "Rabies", category: "vaccination", completed: false, statusLabel: "Recommended", statusType: "warning" },
    { tripId: baliTrip.id, title: "Flight tickets", category: "booking", completed: true, statusLabel: "Confirmed", statusType: "success" },
    { tripId: baliTrip.id, title: "Villa reservation (Ubud)", category: "booking", completed: false, statusLabel: "Browsing", statusType: "warning" },
    { tripId: baliTrip.id, title: "Scooter rental", category: "booking", completed: false, statusLabel: "Not yet", statusType: "warning" },
    { tripId: baliTrip.id, title: "Mosquito repellent", category: "other", completed: false, statusLabel: "To buy", statusType: "warning" },
    { tripId: baliTrip.id, title: "International driving permit", category: "other", completed: false, statusLabel: "Pending", statusType: "warning" },
  ]);

  console.log("Created Bali documents");
  console.log("Seed complete!");
  process.exit(0);
}

seed().catch(console.error);
