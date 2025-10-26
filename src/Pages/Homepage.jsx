import MyContainer from "../Components/MyContainer";
import useServices from "../Components/UseService";
import ServiceCard from "../Components/ServiceCard";
import SkeletonLoader from "../Components/SkeletonLoader";
import HeroSlider from "../Components/HeroSlider";
import "animate.css";
import Vets from "../Components/Vets";
import CareTips from "../Components/CareTips";
import LoadTab from "../Components/LoadTab";
import { useState } from "react";
import BrandSlider from "../Components/BrandSlider";

const Homepage = () => {
  const { services, careTips, vets, loading } = useServices();
  const [activeTab, setActiveTab] = useState("services");
  const renderContent = () => {
    switch (activeTab) {
      case "services":
        return loading ? (
          <SkeletonLoader count={6} />
        ) : (
          <div className="grid animate__animated animate__slideInUp animate__delay-0.5s flex-1 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 p-6 lg:p-10 gap-6">
            {services.map((service) => (
              <ServiceCard key={service.serviceId} service={service} />
            ))}
          </div>
        );
      case "vets":
        return <Vets vets={vets} />;
      case "tips":
        return <CareTips careTips={careTips} />;
    }
  };

  return (
    <MyContainer className={"flex-1 flex-col justify-center items-center flex"}>
      <HeroSlider />
      <LoadTab activeTab={activeTab} setActiveTab={setActiveTab} />
      {renderContent()}
      <h3 className="text-xl mt-10 font-bold">Brands</h3>
      <BrandSlider />
    </MyContainer>
  );
};

export default Homepage;
