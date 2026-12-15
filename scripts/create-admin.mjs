// Create a panel admin, or reset an existing admin's password.
//   npm run admin:create -- "Full Name" name@example.com
// A random password is printed once: write it down and change nothing else.
// Reads MONGODB_URI from .env.local (see the npm script in package.json).
import crypto from 'node:crypto';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';

const [name, rawEmail] = process.argv.slice(2);
const email = (rawEmail ?? '').trim().toLowerCase();

if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
  console.error('Usage: npm run admin:create -- "Full Name" name@example.com');
  process.exit(1);
}
if (!process.env.MONGODB_URI) {
  console.error('MONGODB_URI is not set (put it in .env.local)');
  process.exit(1);
}

// Same collection and fields as src/lib/server/models/AdminUser.ts
const AdminUser = mongoose.model(
  'AdminUser',
  new mongoose.Schema(
    {
      name: { type: String, required: true, trim: true },
      email: { type: String, required: true, unique: true, lowercase: true, trim: true },
      passwordHash: { type: String, required: true },
      isActive: { type: Boolean, default: true },
    },
    { timestamps: true }
  )
);

const password = crypto.randomBytes(12).toString('base64url');

try {
  await mongoose.connect(process.env.MONGODB_URI);
  const passwordHash = await bcrypt.hash(password, 12);
  const existing = await AdminUser.findOne({ email });

  if (existing) {
    existing.name = name;
    existing.passwordHash = passwordHash;
    existing.isActive = true;
    await existing.save();
    console.log(`Password reset for ${email}`);
  } else {
    await AdminUser.create({ name, email, passwordHash });
    console.log(`Admin created: ${email}`);
  }
  console.log(`Password: ${password}`);
} catch (error) {
  console.error(error);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
