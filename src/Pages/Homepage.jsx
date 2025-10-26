import MyContainer from "../Components/MyContainer";
import useServices from "../Components/UseService";
import ServiceCard from "../Components/ServiceCard";
import SkeletonLoader from "../Components/SkeletonLoader";
import HeroSlider from "../Components/HeroSlider";
const Homepage = () => {
  const { services, loading } = useServices();
  return (
    <MyContainer className={"flex-1 flex-col justify-center items-center flex"}>
      <HeroSlider />

      {loading ? (
        <SkeletonLoader count={6} />
      ) : (
        <div className="grid flex-1 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 p-6 lg:p-10 gap-6">
          {services.map((service) => (
            <ServiceCard key={service.serviceId} service={service} />
          ))}
        </div>
      )}
    </MyContainer>
  );
};

export default Homepage;
