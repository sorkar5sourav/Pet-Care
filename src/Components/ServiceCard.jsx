import React from "react";

import { Link } from "react-router";
const ServiceCard = ({ service }) => {
  const { Name, price, rating, image, serviceId } = service;
  //   console.log(service);
  return (
    <div className="card flex flex-col justify-between bg-[#8aa3b7] text-white shadow-sm">
      <figure>
        <img src={image} className="" alt={Name} />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{Name}</h2>
        <div className="flex justify-between  my-2 font-medium">
          <div className="px-[10px] py-[6px] rounded-md flex items-center text-[#00d390] bg-green-100">
            {price} $
          </div>
          <div className="px-[10px] py-[6px] rounded-md flex items-center text-[#ff8811] bg-amber-100">
            {rating}★
          </div>
        </div>
        <div className="card-actions justify-center">
          <Link to={`/details/${serviceId}`} className="btn btn-primary w-2/5">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;
