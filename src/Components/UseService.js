import axios from "axios";
import { useEffect, useState } from "react";

const useServices = () => {
  const [services, setServices] = useState([]);
  const [careTips, setCareTips] = useState([]);
  const [vets, setVets] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);

    // Load all three JSON files in parallel
    Promise.all([
      axios("../service.json"),
      axios("../care-tips.json"),
      axios("../vets.json"),
    ])
      .then(([servicesData, careTipsData, vetsData]) => {
        setServices(servicesData.data);
        setCareTips(careTipsData.data);
        setVets(vetsData.data);
      })
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
  }, []);

  return { services, careTips, vets, loading, error };
};

export default useServices;
