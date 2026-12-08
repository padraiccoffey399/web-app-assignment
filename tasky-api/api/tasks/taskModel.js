import mongoose from 'mongoose';

const Schema = mongoose.Schema;

const PlaceSchema = new Schema({
  name: { type: String, required: true },
  description: String,
  plannedVisitDate: { type: Date, required: true },
  visited: { type: Boolean, default: false },
  priority: { type: String, enum: ["Low", "Medium", "High"], required: true },
  created_at: Date,
  updated_at: Date,
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User'
},

});

export default mongoose.model('Place', PlaceSchema);
