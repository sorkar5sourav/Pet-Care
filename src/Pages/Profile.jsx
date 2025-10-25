import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router";
const Profile = () => {
  const { user } = useContext(AuthContext);

  // console.log(user);
  return (
    <div className="p-6 flex-1 flex flex-col justify-center items-center">
      <h2 className="text-4xl font-bold mb-4">{user?.displayName}</h2>
      <p className="text-gray-400">{user?.email}</p>

      <img src={user.photoURL} alt={user.displayName} />

      <Link to={"/update-profile"} className="btn btn-primary">
        Update Profile
      </Link>
    </div>
  );
};

export default Profile;
