import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router";
const Profile = () => {
  const { user } = useContext(AuthContext);

  // console.log(user);
  return (
    <div className="p-6 flex-1  flex flex-col justify-center items-center">
      <div className="bg-[#81cedc] my-20 p-4 md:p-10 rounded-2xl md:min-w-5/7 lg:min-w-4/7 text-center">
        <div className="flex flex-col items-center justify-center gap-4">
          {" "}
          <h2 className="text-4xl text-blue-600 font-bold my-4 md:m-0">
            {user?.displayName}
          </h2>
          <p className="text-gray-500 mb-6 md:m-0">{user?.email}</p>
        </div>
        <div className="md:flex items-center justify-between md:mt-10">
          <img
            className="h-80 md:h-60 lg:h-80 rounded-full"
            src={user.photoURL}
            alt={user.displayName}
          />

          <Link to={"/update-profile"} className="btn btn-primary m-4">
            Update Profile
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Profile;
