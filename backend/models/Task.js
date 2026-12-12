import mongoose from 'mongoose';

const taskSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  title: { type: String, required: true, trim: true, maxlength: 140 },
  description: { type: String, required: true, trim: true, maxlength: 1000 },
  status: { type: String, enum: ['pending', 'completed'], default: 'pending', index: true },
  color: { type: String, default: '#FFF4BD' },
  dueDate: { type: Date, default: null },
  reminder: { type: Date, default: null },
  repeat: { type: String, enum: ['none', 'daily', 'weekly', 'monthly', 'custom'], default: 'none' },
  repeatDays: [{ type: String, enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] }],
  listId: { type: mongoose.Schema.Types.ObjectId, ref: 'List', default: null }
}, { timestamps: true });

taskSchema.index({ userId: 1, dueDate: 1 });
export default mongoose.model('Task', taskSchema);
