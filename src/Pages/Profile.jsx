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
      <img
        className="h-80 w-80 my-10"
        src={user?.photoURL}
        alt="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
      />
      <Link to={"/update-profile"} className="btn btn-primary">
        Update Profile
      </Link>
    </div>
  );
};

export default Profile;
