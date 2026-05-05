import { prisma } from './src/lib/prisma.js';
import 'dotenv/config';

async function test() {
    try {
        console.log('Testing Prisma Connection...');
        const count = await prisma.user.count();
        console.log('User count:', count);
    } catch (e) {
        console.error('Prisma Error:', e);
    } finally {
        await prisma.$disconnect();
    }
}

test();
