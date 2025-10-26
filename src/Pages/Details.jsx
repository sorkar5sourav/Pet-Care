import { useParams } from "react-router-dom";
import useServices from "../Components/UseService";
import { AuthContext } from "../context/AuthContext";
import MyContainer from "../Components/MyContainer";
const Details = () => {
  const { services, loading } = useServices();
  const { id } = useParams();
  const service = services.find((p) => p.serviceId === Number(id));
  if (loading) {
    return (
      <div className="p-4">
        <div className="flex justify-center items-center h-64">
          <span className="loading loading-spinner loading-lg"></span>
        </div>
      </div>
    );
  }

  if (!service) {
    return (
      <div className="p-4">
        <div className="alert alert-error">
          <span>Service not found!</span>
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
  return (
    <MyContainer
      className={
        "flex-1 flex-col justify-center items-center flex p-4 md:p-10 "
      }
    >
      <div className="p-6 my-20 bg-[#82b0c4] rounded-4xl text-center">
        <h2 className="text-4xl  my-4 font-bold text-[#071621]">{Name}</h2>
        <div className="flex flex-col lg:flex-row justify-between xl:mx-40 items-center">
          <img
            src={image}
            alt={Name}
            className="rounded-2xl my-10 lg:mx-0 md:h-100 mx-auto"
          />
          <div className="flex flex-col gap-10 my-10 mx-6 justify-items-start">
            <p className="mb-2 text-2xl md:text-3xl text-white">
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
    </MyContainer>
  );
};

export default Details;

//  "serviceId": 102,
//     "serviceName": "Anti-Freeze Safety & Toxicity Check-up",
//     "providerName": "PetGuard Vets",
//     "providerEmail": "vets@petguard.com",
//     "price": 65,
//     "rating": 4.9,
//     "slotsAvailable": 2,
//     "description": "A focused veterinary check-up and consultation on winter hazards like antifreeze, road salt, and proper pet hydration.",
//     "image": "https://i.ibb.co.com/QjXRtw0q/Safety-check-up.png",
//     "category": "Veterinary & Safety"
//   },
