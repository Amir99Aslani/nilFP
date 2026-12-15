import 'server-only';
import { Schema, model, models, type InferSchemaType, type Model } from 'mongoose';

// Panel users. Kept apart from any future site users, so a visitor account can never act as an admin.
const schema = new Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true, maxlength: 160 },
    passwordHash: { type: String, required: true, select: false }, // never returned unless asked for
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export type AdminUserDoc = InferSchemaType<typeof schema>;

export const AdminUser: Model<AdminUserDoc> =
  (models.AdminUser as Model<AdminUserDoc> | undefined) ?? model<AdminUserDoc>('AdminUser', schema);
