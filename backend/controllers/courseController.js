
import Course from "../models/Course.js";

export const getCourses = async (req, res) => {
  try {
    const courses = await Course.find({ isPublished: true });
    res.json(courses);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};
export const getCourseById = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);

    if (course) {
      res.json(course);
    } else {
      res.status(404).json({ message: 'Course not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};
export const createCourse = async (req, res) => {
  try {
    const { title, pdfLink, mainVideoLink, projectVideoLink, isPublished } = req.body;

    if (!title || !pdfLink) {
      return res.status(400).json({ message: 'Title and PDF link are required' });
    }

    const course = new Course({
      title,
      pdfLink,
      mainVideoLink,
      projectVideoLink,
      isPublished: isPublished !== undefined ? isPublished : true,
    });

    const createdCourse = await course.save();
    res.status(201).json(createdCourse);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const updateCourse = async (req, res) => {
  try {
    const { title, pdfLink, mainVideoLink, projectVideoLink, isPublished } = req.body;

    const course = await Course.findById(req.params.id);

    if (course) {
      course.title = title || course.title;
      course.pdfLink = pdfLink || course.pdfLink;
      course.mainVideoLink = mainVideoLink || course.mainVideoLink;
      course.projectVideoLink = projectVideoLink || course.projectVideoLink;
      if (isPublished !== undefined) course.isPublished = isPublished;

      const updatedCourse = await course.save();
      res.json(updatedCourse);
    } else {
      res.status(404).json({ message: 'Course not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const deleteCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);

    if (course) {
      await course.remove();
      res.json({ message: 'Course removed' });
    } else {
      res.status(404).json({ message: 'Course not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};
