import mongoose, { Document, Model } from 'mongoose';

export interface IMovie extends Document {
  title: string;
  description: string;
  poster: string;
  year: number;
  rating: number;
  genre: string[];
  createdAt?: Date;
  updatedAt?: Date;
}

const MovieSchema = new mongoose.Schema<IMovie>(
  {
    title: {
      type: String,
      required: [true, 'Please provide a title for this movie.'],
      maxlength: [100, 'Title cannot be more than 100 characters'],
    },
    description: {
      type: String,
      required: [true, 'Please provide a description for this movie.'],
    },
    poster: {
      type: String,
      required: [true, 'Please provide a poster URL for this movie.'],
    },
    year: {
      type: Number,
      required: [true, 'Please provide a release year for this movie.'],
    },
    rating: {
      type: Number,
      required: [true, 'Please provide a rating for this movie.'],
      min: 0,
      max: 10,
    },
    genre: {
      type: [String],
      required: [true, 'Please provide at least one genre.'],
    },
  },
  {
    timestamps: true,
  }
);

const Movie: Model<IMovie> =
  mongoose.models.Movie || mongoose.model<IMovie>('Movie', MovieSchema);

export default Movie;
