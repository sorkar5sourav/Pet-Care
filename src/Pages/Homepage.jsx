import React from "react";
import MyContainer from "../Components/MyContainer";
import useServices from "../Components/UseService";
import ServiceCard from "../Components/ServiceCard";
import SkeletonLoader from "../Components/SkeletonLoader";
const Homepage = () => {
  const { services, loading } = useServices();
  return (
    <MyContainer>
      {loading ? (
        <SkeletonLoader count={12} />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 p-10 gap-6">
          {services.map((product) => (
            <ServiceCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </MyContainer>
  );
};

export default Homepage;
