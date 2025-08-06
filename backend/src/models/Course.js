import mongoose from 'mongoose';

const lessonSchema = new mongoose.Schema({
  title: { type: String, required: true },
  videoUrl: { type: String, required: true }, // Cloudinary URL
  duration: { type: Number, required: true }, // in seconds
});

const sectionSchema = new mongoose.Schema({
  title: { type: String, required: true },
  lessons: [lessonSchema],
});

const courseSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, index: true },
    description: { type: String },
    instructor: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    price: { type: Number, default: 0 },
    isPublished: { type: Boolean, default: false, index: true },
    sections: [sectionSchema],
  },
  { timestamps: true }
);

courseSchema.index({ createdAt: -1 });

export default mongoose.model('Course', courseSchema);