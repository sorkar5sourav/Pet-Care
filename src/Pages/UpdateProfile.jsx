import React, { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const UpdateProfile = () => {
  const { updateProfileFunc, user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: user?.displayName || "",
    photoURL: user?.photoURL || "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await updateProfileFunc(formData.name, formData.photoURL);
      navigate("/profile");
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 flex justify-center items-center bg-linear-to-br from-blue-600 via-indigo-600 to-purple-600 relative overflow-hidden">
      <div className="card-body max-w-4/5 md:max-w-4/7 lg:max-w-3/7 mx-auto">
        <h2 className="text-3xl font-bold text-center my-8">
          Update Your Name and PhotoURL
        </h2>
        {/* <div className="border border-gray-200 w-full mb-2"></div> */}
        <fieldset className="fieldset backdrop-blur-lg bg-white/10 border border-white/20 shadow-2xl rounded-2xl p-8">
          {error && (
            <div className="alert alert-error mb-4">
              <span>{error}</span>
            </div>
          )}
          <form onSubmit={handleSubmit}>
            <div>
              <label className="block text-sm font-medium mb-1">Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Enter your full name"
                className="input input-bordered w-full bg-white/20 placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-pink-400"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Photo</label>
              <input
                type="text"
                name="photoURL"
                value={formData.photoURL}
                onChange={handleInputChange}
                placeholder="Your photo URL here"
                className="input input-bordered w-full bg-white/20 placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-pink-400"
                required
              />
            </div>
            <button
              type="submit"
              className="btn btn-primary mt-6 w-full"
              disabled={loading}
            >
              {loading ? "Updating..." : "Update Profile"}
            </button>
          </form>
        </fieldset>
      </div>
    </div>
  );
};

export default UpdateProfile;
