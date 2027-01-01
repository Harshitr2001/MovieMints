import mongoose from 'mongoose';

const { ObjectId } = mongoose.Schema.Types;

const reviewSchema = new mongoose.Schema({
  owner: { type: ObjectId, ref: 'User', required: true },
  parentMovie: { type: ObjectId, ref: 'Movie', required: true },
  content: { type: String, trim: true, default: '' },
  rating: { type: Number, required: true },
});

// One review per user per movie, also when two requests arrive at the same time.
reviewSchema.index({ parentMovie: 1, owner: 1 }, { unique: true });

export const Review = mongoose.model('Review', reviewSchema);
