// Import necessary modules
import mongoose from 'mongoose';
import bcrypt from 'bcrypt'
import User from './src/models/User.js';
import Course from './src/models/Course.js';
import Enrollment from './src/models/Enrollment.js';
import { connectDB } from './src/config/db.js';

// Seed function to insert data
const seed = async () => {
  try {
    await connectDB(); // Connect to MongoDB

    // Clear existing data (optional, for clean seeding)
    await User.deleteMany({});
    await Course.deleteMany({});
    await Enrollment.deleteMany({});
    console.log('Cleared existing data');

    // Seed users
    const users = [
      {
        username: "adminuser",
        email: "admin@example.com",
        password: await bcrypt.hash("admin123", 10),  // Hashed password
        role: "admin",
        bio: "Platform Admin",
        avatar: "https://res.cloudinary.com/demo/image/upload/v1/eduzone/admin-avatar.jpg",
        createdAt: new Date("2024-10-01T00:00:00Z"),
        updatedAt: new Date("2024-10-01T00:00:00Z")
      },
      {
        username: "instructoruser",
        email: "instructor@example.com",
        password: await bcrypt.hash("instructor123", 10),
        role: "instructor",
        bio: "Experienced Instructor",
        avatar: "https://res.cloudinary.com/demo/image/upload/v1/eduzone/instructor-avatar.jpg",
        createdAt: new Date("2024-10-01T00:00:00Z"),
        updatedAt: new Date("2024-10-01T00:00:00Z")
      },
      {
        username: "studentuser",
        email: "student@example.com",
        password: await bcrypt.hash("student123", 10),
        role: "student",
        bio: "Eager Learner",
        avatar: "https://res.cloudinary.com/demo/image/upload/v1/eduzone/student-avatar.jpg",
        createdAt: new Date("2024-10-01T00:00:00Z"),
        updatedAt: new Date("2024-10-01T00:00:00Z")
      }
    ];

    const insertedUsers = await User.insertMany(users);
    console.log('Seeded 3 users');

    // Seed courses (linked to instructor)
    const instructorId = insertedUsers[1]._id;  // instructoruser's ID (index 1)
    const courses = [
      {
        title: "Learn JavaScript Basics",
        description: "Introduction to JavaScript for beginners",
        instructor: instructorId,
        price: 0,
        isPublished: false,
        sections: [
          {
            title: "Introduction",
            lessons: [
              {
                title: "What is JavaScript?",
                videoUrl: "https://res.cloudinary.com/demo/video/upload/v1/eduzone/js-intro.mp4",
                duration: 300
              },
              {
                title: "Variables and Data Types",
                videoUrl: "https://res.cloudinary.com/demo/video/upload/v1/eduzone/js-variables.mp4",
                duration: 420
              }
            ]
          }
        ],
        createdAt: new Date("2024-10-01T00:00:00Z"),
        updatedAt: new Date("2024-10-01T00:00:00Z")
      }
    ];

    const insertedCourses = await Course.insertMany(courses);
    console.log('Seeded 1 course');

    // Seed enrollments (linked to student and course)
    const studentId = insertedUsers[2]._id;  // studentuser's ID (index 2)
    const courseId = insertedCourses[0]._id;  // Course ID
    const enrollments = [
      {
        student: studentId,
        course: courseId,
        progress: [
          {
            lessonId: "0.0",
            completed: true,
            completedAt: new Date("2024-10-02T00:00:00Z")
          },
          {
            lessonId: "0.1",
            completed: false,
            completedAt: null
          }
        ],
        createdAt: new Date("2024-10-01T00:00:00Z"),
        updatedAt: new Date("2024-10-01T00:00:00Z")
      }
    ];

    await Enrollment.insertMany(enrollments);
    console.log('Seeded 1 enrollment');

    console.log('Seed data inserted successfully!');
  } catch (error) {
    console.error('Seed error:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  }
};

// Run the seed function
seed();