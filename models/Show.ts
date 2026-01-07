import mongoose, { Document, Model } from 'mongoose';

export interface IShow extends Document {
  title: string;
  description: string;
  poster: string;
  year: number;
  rating: number;
  genre: string[];
  seasons: number;
  createdAt?: Date;
  updatedAt?: Date;
}

const ShowSchema = new mongoose.Schema<IShow>(
  {
    title: {
      type: String,
      required: [true, 'Please provide a title for this show.'],
      maxlength: [100, 'Title cannot be more than 100 characters'],
    },
    description: {
      type: String,
      required: [true, 'Please provide a description for this show.'],
    },
    poster: {
      type: String,
      required: [true, 'Please provide a poster URL for this show.'],
    },
    year: {
      type: Number,
      required: [true, 'Please provide a release year for this show.'],
    },
    rating: {
      type: Number,
      required: [true, 'Please provide a rating for this show.'],
      min: 0,
      max: 10,
    },
    genre: {
      type: [String],
      required: [true, 'Please provide at least one genre.'],
    },
    seasons: {
      type: Number,
      required: [true, 'Please provide the number of seasons.'],
    },
  },
  {
    timestamps: true,
  }
);

const Show: Model<IShow> =
  mongoose.models.Show || mongoose.model<IShow>('Show', ShowSchema);

export default Show;
