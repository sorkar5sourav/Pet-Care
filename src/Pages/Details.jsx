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
    <MyContainer>
      <div className="p-4 text-center">
        <h2 className="text-2xl font-bold mb-2">{Name}</h2>
        <img src={image} alt={Name} className="mb-4 mx-auto" />
        <p className="mb-2">
          <strong>Description:</strong> {description}
        </p>
        <p className="mb-2">
          <strong>Provider:</strong> {providerName} ({providerEmail})
        </p>
        <p className="mb-2">
          <strong>Price:</strong> ${price}
        </p>
        <p className="mb-2">
          <strong>Rating:</strong> {rating}★
        </p>
        <p className="mb-2">
          <strong>Slots Available:</strong> {slotsAvailable}
        </p>
        <p className="mb-2">
          <strong>Category:</strong> {category}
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
