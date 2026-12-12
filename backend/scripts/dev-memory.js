import { MongoMemoryServer } from 'mongodb-memory-server';
process.env.JWT_SECRET ||= 'listify-local-development-secret';
process.env.CLIENT_URL ||= 'http://localhost:5173';
process.env.PORT ||= '5000';

const mongod = await MongoMemoryServer.create({
  instance: { dbName: 'listify' }
});
process.env.MONGODB_URI = mongod.getUri('listify');

const { seedDatabase } = await import('./seed.js');
const credentials = await seedDatabase();
console.log(`Demo login: ${credentials.email} / ${credentials.password}`);

await import('../utils/server.js');
