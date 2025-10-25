import React from "react";
import MyContainer from "../Components/MyContainer";
import useServices from "../Components/UseService";
import ServiceCard from "../Components/ServiceCard";
import SkeletonLoader from "../Components/SkeletonLoader";
import HeroSlider from "../Components/HeroSlider";
import SpringLoader from "../Components/SpringLoader";
const Homepage = () => {
  const { services, loading } = useServices();
  return (
    <MyContainer>
      <HeroSlider />

      {loading ? (
        <SkeletonLoader count={6} />
      ) : (
        <div className="grid flex-1 grid-cols-1 lg:grid-cols-2 p-10 gap-6">
          {services.map((service) => (
            <ServiceCard key={service.serviceId} service={service} />
          ))}
        </div>
      )}
    </MyContainer>
  );
};

export default Homepage;
