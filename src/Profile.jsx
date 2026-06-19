import { useContext } from "react";
import { UserContext } from "./UserContext";

function Profile() {
  const { profileInfo } = useContext(UserContext);

  return (
    <div>
      <h2>Profile Information</h2>

      <p>Email: {profileInfo.email}</p>
      <p>City: {profileInfo.city}</p>
      <p>Phone: {profileInfo.phone}</p>
    </div>
  );
}

export default Profile;