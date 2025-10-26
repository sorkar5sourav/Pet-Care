import React from "react";

const LoadTab = ({ activeTab, setActiveTab }) => {
  const handleTabClick = (tabName) => {
    setActiveTab(tabName);
  };

  return (
    <div role="tablist" className="tabs gap-10 lg:gap-40 tabs-lift">
      <button
        role="tab"
        onClick={() => handleTabClick("tips")}
        className={`btn ${
          activeTab === "tips" ? "" : "btn-soft"
        } btn-success text-lg font-bold md:text-2xl w-25 md:w-40 md:h-15 lg:h-20 lg:w-60 rounded-4xl ${
          activeTab === "tips" ? "tab-active" : ""
        }`}
      >
        Tips
      </button>
      <button
        role="tab"
        onClick={() => handleTabClick("services")}
        className={`btn ${
          activeTab === "services" ? "" : "btn-soft"
        } btn-success w-25 text-lg font-bold md:text-2xl md:w-40 md:h-15 lg:h-20 lg:w-60 rounded-4xl ${
          activeTab === "services" ? "tab-active" : ""
        }`}
      >
        Services
      </button>
      <button
        role="tab"
        onClick={() => handleTabClick("vets")}
        className={`btn ${
          activeTab === "vets" ? "" : "btn-soft"
        } btn-success w-25 md:w-40 text-lg font-bold md:text-2xl md:h-15 lg:h-20 lg:w-60 rounded-4xl ${
          activeTab === "vets" ? "tab-active" : ""
        }`}
      >
        Vets
      </button>
    </div>
  );
};

export default LoadTab;
