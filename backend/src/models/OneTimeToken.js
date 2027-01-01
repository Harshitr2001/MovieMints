import mongoose from 'mongoose';

const oneTimeTokenSchema = new mongoose.Schema({
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  purpose: {
    type: String,
    enum: ['verify-email', 'reset-password'],
    required: true,
  },
  hash: { type: String, required: true },
  failedAttempts: { type: Number, default: 0 },
  sentAt: { type: Date, required: true },
  // MongoDB removes the record once this moment has passed.
  expiresAt: { type: Date, required: true, expires: 0 },
});

oneTimeTokenSchema.index({ owner: 1, purpose: 1 }, { unique: true });

export const OneTimeToken = mongoose.model('OneTimeToken', oneTimeTokenSchema);
