import mongoose from 'mongoose';

const actorSchema = new mongoose.Schema(
  {
    name: { type: String, trim: true, required: true },
    about: { type: String, trim: true, required: true },
    gender: { type: String, trim: true, required: true },
    avatar: {
      type: new mongoose.Schema(
        {
          url: String,
          public_id: String,
          source: { type: String, enum: ['tmdb'] },
        },
        { _id: false }
      ),
    },
  },
  { timestamps: true }
);

export const Actor = mongoose.model('Actor', actorSchema);
