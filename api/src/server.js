import { createApp } from './app.js';
import { User } from './models/User.js';
import { connectDB } from './db.js';
const port = Number(process.env.PORT || 4000);
try {
  if (!process.env.SESSION_SECRET) throw new Error("SESSION_SECRET is required. Configure api/.env.");
  await connectDB();
  await User.init();
  const app = createApp();
  app.listen(port, () => console.log(`TripTally API ready at http://localhost:${port}`));
} catch (error) {
  console.error('Database startup failed:', error.message);
  process.exit(1);
}
