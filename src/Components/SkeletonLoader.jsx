const SkeletonLoader = ({ count }) => {
  return (
    <div className="grid flex-1 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 p-6 lg:p-10 gap-6">
      {Array(count)
        .fill(0)
        .map((_, i) => (
          <div
            key={i}
            className="flex flex-col w-70 gap-4 justify-center border border-gray-200 rounded-2xl p-2 items-center"
          >
            <div className="skeleton h-80 w-full"></div>
            <div className="skeleton h-4 w-9/10"></div>
            <div className="flex justify-between w-9/10">
              <div className="skeleton h-4 w-8"></div>
              <div className="skeleton h-4 w-8"></div>
            </div>
            <div className="skeleton h-4 w-1/2"></div>
          </div>
        ))}
    </div>
  );
};

export default SkeletonLoader;
