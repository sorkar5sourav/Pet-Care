import React from "react";
import axios from "axios";
import { useEffect, useState } from "react";
const CareTips = () => {
  const [CareTips, setCareTips] = useState([]);
  useEffect(() => {
    axios("../care-tips.json").then((data) => setCareTips(data.data));
  }, []);
  return (
    <div className="grid animate__animated animate__slideInLeft animate__delay-0.5s flex-1 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 p-6 lg:p-10 gap-6">
      {CareTips.map((care) => (
        <div key={care.tipId} className="card bg-base-100 shadow-sm">
          <div className="card-body">
            <div className="flex justify-between items-center">
              <h2 className="card-title text-[#357fa7]">{care.title}</h2>
              <span
                className={`${
                  care.importanceLevel == "High"
                    ? "text-red-500 "
                    : care.importanceLevel == "Medium"
                    ? "text-yellow-500"
                    : "text-purple-500"
                }`}
              >
                {" "}
                {care.importanceLevel}{" "}
              </span>
            </div>
            <p className="text-gray-500">{care.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CareTips;
