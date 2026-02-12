import mernData from "../../data/merndata";
import CourseCard from "../../components/courseCard/CourseCard";
import  "./courses.css"

const Courses = () => {
  return (
    <div className="mern" id="study">
      <h1 className="path">Complete MERN Learning Path</h1>

      <div className="courses">
        {mernData.map((item, index) => (
          <CourseCard key={index} course={item} />
        ))}
      </div>
    </div>
  );
};

export default Courses;
