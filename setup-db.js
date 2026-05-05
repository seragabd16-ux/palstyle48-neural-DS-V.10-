import pkg from 'pg';
const { Pool } = pkg;
import 'dotenv/config';

const dbUrl = process.env.DATABASE_URL;

async function setup() {
    console.log('Connecting to:', dbUrl ? dbUrl.split('@')[1] : 'NONE');
    const pool = new Pool({ connectionString: dbUrl });
    
    try {
        await pool.query(`
            CREATE TABLE IF NOT EXISTS "User" (
                "id" TEXT NOT NULL,
                "email" TEXT NOT NULL,
                "password" TEXT NOT NULL,
                "name" TEXT NOT NULL,
                "role" TEXT NOT NULL DEFAULT 'admin',
                "loginAttempts" INTEGER NOT NULL DEFAULT 0,
                "lockUntil" TIMESTAMP(3),
                "lastLogin" TIMESTAMP(3),
                "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
                "updatedAt" TIMESTAMP(3) NOT NULL,
                CONSTRAINT "User_pkey" PRIMARY KEY ("id")
            );

            CREATE TABLE IF NOT EXISTS "Session" (
                "id" TEXT NOT NULL,
                "userId" TEXT NOT NULL,
                "token" TEXT NOT NULL,
                "ip" TEXT,
                "userAgent" TEXT,
                "expiresAt" TIMESTAMP(3) NOT NULL,
                "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
                CONSTRAINT "Session_pkey" PRIMARY KEY ("id")
            );

            CREATE TABLE IF NOT EXISTS "WebhookEvent" (
                "id" TEXT NOT NULL,
                "provider" TEXT NOT NULL,
                "eventType" TEXT,
                "payload" JSONB NOT NULL,
                "processed" BOOLEAN NOT NULL DEFAULT false,
                "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
                CONSTRAINT "WebhookEvent_pkey" PRIMARY KEY ("id")
            );

            CREATE TABLE IF NOT EXISTS "Platform" (
                "id" TEXT NOT NULL,
                "name" TEXT NOT NULL,
                "displayName" TEXT NOT NULL,
                "isConnected" BOOLEAN NOT NULL DEFAULT false,
                "accessToken" TEXT,
                "refreshToken" TEXT,
                "apiKey" TEXT,
                "apiSecret" TEXT,
                "supplierId" TEXT,
                "metadata" JSONB,
                "tokenExpiry" TIMESTAMP(3),
                "lastSync" TIMESTAMP(3),
                "syncStatus" TEXT NOT NULL DEFAULT 'idle',
                "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
                "updatedAt" TIMESTAMP(3) NOT NULL,
                CONSTRAINT "Platform_pkey" PRIMARY KEY ("id")
            );

            CREATE TABLE IF NOT EXISTS "Message" (
                "id" TEXT NOT NULL,
                "platform" TEXT NOT NULL,
                "customerName" TEXT NOT NULL,
                "lastMessage" TEXT NOT NULL,
                "time" TEXT NOT NULL,
                "unread" INTEGER NOT NULL DEFAULT 0,
                "aiReplied" BOOLEAN NOT NULL DEFAULT false,
                "needsHuman" BOOLEAN NOT NULL DEFAULT false,
                "metadata" JSONB,
                "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
                "updatedAt" TIMESTAMP(3) NOT NULL,
                CONSTRAINT "Message_pkey" PRIMARY KEY ("id")
            );
            
            CREATE UNIQUE INDEX IF NOT EXISTS "User_email_key" ON "User"("email");
            CREATE UNIQUE INDEX IF NOT EXISTS "Session_token_key" ON "Session"("token");
            CREATE UNIQUE INDEX IF NOT EXISTS "Platform_name_key" ON "Platform"("name");
        `);
        console.log('Database tables created successfully');
    } catch (err) {
        console.error('Error creating tables:', err);
    } finally {
        await pool.end();
    }
}

setup();
