import { useContext } from "react";
import { UserContext } from "./UserContext";

function Student() {
  const { studentName } = useContext(UserContext);

  return (
    <div>
      <h2>Student Details</h2>
      <p>Name: {studentName}</p>
    </div>
  );
}

export default Student;