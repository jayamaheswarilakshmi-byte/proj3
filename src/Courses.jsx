import { useContext } from "react";
import { UserContext } from "./UserContext";

function Courses() {
  const { enrolledCourses } = useContext(UserContext);

  return (
    <div>
      <h2>Enrolled Courses</h2>

      <ul>
        {enrolledCourses.map((course, index) => (
          <li key={index}>{course}</li>
        ))}
      </ul>
    </div>
  );
}

export default Courses;