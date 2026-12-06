const dns = require('node:dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);

const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const { MongoClient, ServerApiVersion } = require('mongodb');
const bcrypt = require('bcryptjs');

const mongoUri      = process.env.MONGODB_URI || 'mongodb://localhost:27017';
const ADMIN_USERNAME = process.env.ADMIN_USERNAME;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;

async function seedAdmin() {
  if (!ADMIN_USERNAME || !ADMIN_PASSWORD) {
    console.error(' Set ADMIN_USERNAME and ADMIN_PASSWORD in backend/.env');
    process.exit(1);
  }
  if (ADMIN_PASSWORD.length < 10) {
    console.error(' ADMIN_PASSWORD must be at least 10 characters');
    process.exit(1);
  }

  const client = new MongoClient(mongoUri, {
    serverApi: { version: ServerApiVersion.v1, strict: true, deprecationErrors: true }
  });

  try {
    await client.connect();
    const admins = client.db('smart_mall_parking').collection('admins');

    const existing = await admins.findOne({ username: ADMIN_USERNAME });
    if (existing) {
      console.log(`  Admin "${ADMIN_USERNAME}" already exists — skipping seed.`);
      return;
    }

    await admins.insertOne({
      username:  ADMIN_USERNAME,
      password:  await bcrypt.hash(ADMIN_PASSWORD, 12),
      role:      'admin',
      createdAt: new Date(),
    });

    console.log(` Admin "${ADMIN_USERNAME}" created.`);
  } catch (err) {
    console.error(' Seed error:', err);
  } finally {
    await client.close();
  }
}

seedAdmin();