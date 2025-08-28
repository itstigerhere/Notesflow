import { model, Schema, Types } from 'mongoose';

const noteSchema = new Schema({
  user: { type: Types.ObjectId, ref: 'User', required: true },
  content: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

export default model('Note', noteSchema);
