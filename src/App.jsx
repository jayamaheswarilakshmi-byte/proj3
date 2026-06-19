import { UserContext } from "./UserContext";
import Student from "./Student";
import Courses from "./Courses";
import Profile from "./Profile";

function App() {
  const studentData = {
    studentName: "John",

    enrolledCourses: [
      "React JS",
      "Java",
      "Python"
    ],

    profileInfo: {
      email: "john@gmail.com",
      city: "Chennai",
      phone: "9876543210"
    }
  };

  return (
    <UserContext.Provider value={studentData}>
      <div>
        <h1>LMS User Context</h1>

        <Student />
        <hr />

        <Courses />
        <hr />

        <Profile />
      </div>
    </UserContext.Provider>
  );
}

export default App;