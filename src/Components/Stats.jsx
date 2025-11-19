const Stats = ({ totalCount }) => {
  return (
    <div className="flex items-center justify-center h-44 w-85 bg-white border border-gray-300 rounded-lg shadow-lg mx-auto my-4 text-2xl font-bold mb-4">
      Total count: {totalCount}
    </div>
  );
};

export default Stats;
