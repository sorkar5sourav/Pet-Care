import { Link, useParams } from "react-router-dom";
import useServices from "../Components/UseService";
import MyContainer from "../Components/MyContainer";
import toast from "react-hot-toast";
import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
const Details = () => {
  const { services, loading } = useServices();
  const { id } = useParams();
  const service = services.find((p) => p.serviceId === Number(id));
  const { user } = useContext(AuthContext);
  const [emailValue, setEmailValue] = useState(user.email);
  const [nameValue, setNameValue] = useState(user.displayName);
  // console.log(user);
  if (loading) {
    return (
      <div className="flex-1 flex-col justify-center items-center flex p-4 md:p-10">
        <div className="flex justify-center items-center h-64">
          <span className="loading loading-spinner loading-lg"></span>
        </div>
      </div>
    );
  }

  if (!service) {
    return (
      <div className="flex-1 flex-col justify-center items-center flex p-4 md:p-10">
        <div className="alert alert-error">
          <span>Service not found!</span>
          <Link
            to="/"
            className="btn btn-outline btn-error text-white py-3 px-8 hover:scale-105 transition ease-in-out rounded-lg"
          >
            Go Back!
          </Link>
        </div>
      </div>
    );
  }

  const {
    Name,
    price,
    rating,
    image,
    description,
    providerName,
    providerEmail,
    slotsAvailable,
    category,
  } = service;
  const handleEmailChange = (event) => {
    setEmailValue(event.target.value);
  };
  const handleNameChange = (event) => {
    setNameValue(event.target.value);
  };
  const handleBooking = (e) => {
    e.preventDefault();
    toast.success("Service Booked");
    setEmailValue("");
    setNameValue("");
  };
  return (
    <MyContainer
      className={
        "flex-1 flex-col justify-center items-center flex p-4 md:p-10 "
      }
    >
      <div className="p-6 my-20 bg-linear-to-br from-[#00729b] via-[#00a2dc] to-[#1fc4ff] rounded-4xl text-center">
        <h2 className="text-4xl  mt-4 mb-10 font-bold text-[#071621]">
          {Name}
        </h2>
        <div className="flex flex-col bg-white rounded-2xl lg:flex-row justify-between xl:mx-40 items-center">
          <img
            src={image}
            alt={Name}
            className="rounded-2xl md:mt-10 lg:mt-0 md:h-100"
          />
          <div className="flex flex-col gap-10 my-10 mx-6 justify-items-start">
            <p className="mb-2 text-2xl md:text-3xl text-blue-600 font-bold">
              <strong className="text-[#071621]">Provider:</strong>{" "}
              {providerName} <a href="">({providerEmail})</a>
            </p>
            <div className="flex justify-between">
              <p className="mb-2 md:text-2xl text-green-700">
                <strong className="text-[#071621]">Price:</strong> ${price}
              </p>
              <p className="mb-2 md:text-2xl text-orange-600">
                <strong className="text-[#071621]">Rating:</strong> {rating}★
              </p>
            </div>
            <div className="md:flex justify-between">
              <p className="mb-2 md:text-2xl text-red-700">
                <strong className="text-[#071621]">Slots Available:</strong>{" "}
                {slotsAvailable}
              </p>
              <p className="mb-2 md:text-2xl text-purple-600">
                <strong className="text-[#071621]">Category:</strong> {category}
              </p>
            </div>
          </div>
        </div>
        <p className="my-6 h-80 overflow-y-auto rounded-2xl text-gray-600">
          <strong className="text-[#071621]">Description:</strong> {description}
        </p>
      </div>
      <div className="flex flex-col w-full justify-between items-center md:flex-row bg-[#4b9041] my-6 p-6 rounded-2xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl text-white font-bold">
            Book Your Service Now!
          </h1>
          <p className="text-gray-300 my-4">
            Send Your Name and Contacts to Get a Schedule
          </p>
        </div>
        <form onSubmit={handleBooking}>
          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
            <label className="label">Email</label>
            <input
              onChange={handleEmailChange}
              value={emailValue}
              name="email"
              type="email"
              className="input"
              placeholder="Email"
            />

            <label className="label">Name</label>
            <input
              onChange={handleNameChange}
              value={nameValue}
              type="Name"
              name="name"
              className="input"
              placeholder="Your Name"
            />

            <button type="submit" className="btn btn-neutral mt-4">
              Book Now
            </button>
          </fieldset>
        </form>
      </div>
    </MyContainer>
  );
};

export default Details;
