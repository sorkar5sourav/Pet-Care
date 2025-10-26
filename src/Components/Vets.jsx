import React from "react";

const Vets = ({ vets = [] }) => {
  return (
    <div className="grid animate__animated animate__slideInRight animate__delay-0.5s flex-1 grid-cols-1 md:grid-cols-2 p-6 lg:p-10 gap-6">
      {vets.map((vet) => (
        <div key={vet.expertId} className="card bg-base-100 shadow-sm">
          <figure className="flex flex-col">
            <h2 className="card-title m-4 text-xl text-center md:w-75 lg:w-120">
              {vet.specialty}
            </h2>
            <img src={vet.image} alt={vet.name} />
          </figure>
          <div className="card-body">
            <h2 className="card-title">{vet.name}</h2>
            <div className="badge badge-secondary">{vet.provider}</div>
            <p className="md:w-75 lg:w-120">{vet.bio}</p>
            <div className="card-actions justify-end">
              <div className="badge badge-outline">{vet.contact} </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Vets;
