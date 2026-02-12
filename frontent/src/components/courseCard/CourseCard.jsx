import React from 'react'
import "./courseCard.css"
const CourseCard = ({course}) => {
  return (
       <div className="course">
      <h1>{course.title}</h1>

      <a href={course.viewPdf} target="_blank" rel="">
        {course.pdfText}
      </a>

      <a href={course.videoLink} target="_blank" rel="">
        {course.videoText}
      </a>

      <a href={course.projectLink} target="_blank" rel="">
        {course.projectText}
      </a>

      <a href={course.downloadPdf} download>
        Download PDF
      </a>
    </div>
  )
}

export default CourseCard