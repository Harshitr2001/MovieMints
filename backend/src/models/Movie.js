import mongoose from 'mongoose';
import { GENRES, MOVIE_STATUSES } from '../utils/constants.js';

const { ObjectId } = mongoose.Schema.Types;

const posterSchema = new mongoose.Schema(
  {
    url: { type: String, required: true },
    public_id: { type: String, required: true },
    // Smaller copies of the poster, made by Cloudinary.
    responsive: [String],
  },
  { _id: false }
);

const trailerSchema = new mongoose.Schema(
  {
    url: { type: String, required: true },
    public_id: { type: String, required: true },
  },
  { _id: false }
);

const movieSchema = new mongoose.Schema(
  {
    title: { type: String, trim: true, required: true },
    storyLine: { type: String, trim: true, required: true },
    director: { type: ObjectId, ref: 'Actor' },
    // Stored under its original spelling so existing records keep working.
    releseDate: { type: Date, required: true, alias: 'releaseDate' },
    status: { type: String, required: true, enum: MOVIE_STATUSES },
    type: { type: String, required: true },
    language: { type: String, required: true },
    genres: { type: [String], enum: GENRES },
    tags: [String],
    cast: [
      {
        actor: { type: ObjectId, ref: 'Actor' },
        roleAs: String,
        leadActor: Boolean,
      },
    ],
    writers: [{ type: ObjectId, ref: 'Actor' }],
    poster: posterSchema,
    trailer: { type: trailerSchema, required: true },
  },
  { timestamps: true }
);

movieSchema.index({ status: 1, createdAt: -1 });

export const Movie = mongoose.model('Movie', movieSchema);
