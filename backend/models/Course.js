import mongoose from 'mongoose';

const courseSchema = mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please add a course title'],
    },
    pdfLink: {
      type: String, 
      required: [true, 'Please add a PDF link'],
    },
    mainVideoLink: {
      type: String, 
    },
    projectVideoLink: {
      type: String, 
    },
    isPublished: {
      type: Boolean,
      default: true, 
    },
  },
  {
    timestamps: true,
  }
);

const Course = mongoose.model('Course', courseSchema);

export default Course;
