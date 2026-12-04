import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log(' Starting VelvetKey database seed...');

  // Seed Admin User
  const adminEmail = 'admin@velvetkey.com';
  const existingAdmin = await prisma.user.findUnique({
    where: { email: adminEmail },
  });

  if (!existingAdmin) {
    const passwordHash = await bcrypt.hash('Admin@VelvetKey2026', 10);
    const admin = await prisma.user.create({
      data: {
        name: 'VelvetKey Super Admin',
        email: adminEmail,
        passwordHash,
        role: 'admin',
        isActive: true,
      },
    });
    console.log(` Super Admin created: ${admin.email}`);
  } else {
    console.log(` Admin already exists: ${adminEmail}`);
  }

  //  Seed Default Amenities
  const defaultAmenities = [
    { name: 'Fast WiFi', icon: 'wifi' },
    { name: 'Private Pool', icon: 'waves' },
    { name: 'Air Conditioning', icon: 'air-vent' },
    { name: 'Chef Kitchen', icon: 'utensils' },
    { name: 'Free Parking', icon: 'car' },
    { name: 'Beach Access', icon: 'umbrella' },
    { name: 'Mountain View', icon: 'mountain' },
    { name: 'HDTV with Netflix', icon: 'tv' },
    { name: 'Dedicated Workspace', icon: 'laptop' },
    { name: 'Fitness Gym', icon: 'dumbbell' },
    { name: 'Hot Tub / Jacuzzi', icon: 'bath' },
    { name: 'Pet Friendly', icon: 'paw-print' },
  ];

  for (const amenity of defaultAmenities) {
    await prisma.amenity.upsert({
      where: { name: amenity.name },
      update: {},
      create: amenity,
    });
  }
  console.log(`✅ Seeded ${defaultAmenities.length} default amenities.`);

  console.log('🎉 VelvetKey Database Seed Completed Successfully!');
}

main()
  .catch((e) => {
    console.error(' Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
