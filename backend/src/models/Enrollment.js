import mongoose from 'mongoose';

const progressSchema = new mongoose.Schema({
  lessonId: { type: String, required: true }, // e.g., "0.1" for section 0, lesson 1
  completed: { type: Boolean, default: false },
  completedAt: { type: Date },
});

const enrollmentSchema = new mongoose.Schema(
  {
    student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true, index: true },
    progress: [progressSchema],
  },
  { timestamps: true }
);

export default mongoose.model('Enrollment', enrollmentSchema);