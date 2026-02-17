import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
    console.log('🌱 Seeding database...');

    // Create Admin User
    const adminPassword = await bcrypt.hash('admin123', 10);
    const admin = await prisma.user.upsert({
        where: { username: 'admin' },
        update: {},
        create: {
            username: 'admin',
            password: adminPassword,
            role: 'ADMIN',
            name: 'System Administrator',
        },
    });
    console.log(`✅ Admin user created: ${admin.username}`);

    // Create a test customer
    const customerPassword = await bcrypt.hash('customer123', 10);
    const customer = await prisma.user.upsert({
        where: { username: 'customer' },
        update: {},
        create: {
            username: 'customer',
            password: customerPassword,
            role: 'CUSTOMER',
            name: 'Test Customer',
        },
    });
    console.log(`✅ Customer user created: ${customer.username}`);

    // Create sample products
    const products = [
        { name: 'Small Van', description: 'Suitable for small household items', price: 50 },
        { name: 'Medium Truck', description: 'Ideal for 1-2 bedroom apartments', price: 100 },
        { name: 'Large Truck', description: 'Full house moving service', price: 200 },
    ];

    for (const product of products) {
        await prisma.product.upsert({
            where: { id: products.indexOf(product) + 1 },
            update: {},
            create: product,
        });
    }
    console.log(`✅ ${products.length} products created`);

    console.log('\n🎉 Seeding completed!');
    console.log('\n📝 Default Credentials:');
    console.log('   Admin:    admin / admin123');
    console.log('   Customer: customer / customer123');
}

main()
    .catch((e) => {
        console.error('❌ Seeding failed:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
