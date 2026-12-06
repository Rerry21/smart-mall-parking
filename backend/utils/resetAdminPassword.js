const dns = require('node:dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);

const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const { MongoClient, ServerApiVersion } = require('mongodb');
const bcrypt = require('bcryptjs');

(async () => {
  const { MONGODB_URI, ADMIN_USERNAME, ADMIN_PASSWORD } = process.env;
  if (!MONGODB_URI || !ADMIN_USERNAME || !ADMIN_PASSWORD) {
    console.error(' Need MONGODB_URI, ADMIN_USERNAME and ADMIN_PASSWORD in backend/.env');
    process.exit(1);
  }

  const client = new MongoClient(MONGODB_URI, {
    serverApi: { version: ServerApiVersion.v1, strict: true, deprecationErrors: true }
  });

  try {
    await client.connect();
    const result = await client.db('smart_mall_parking').collection('admins').updateOne(
      { username: ADMIN_USERNAME },
      { $set: { password: await bcrypt.hash(ADMIN_PASSWORD, 12), updatedAt: new Date() } }
    );
    console.log(result.matchedCount ? ' Admin password updated.' : '  No admin with that username.');
  } finally {
    await client.close();
  }
})();