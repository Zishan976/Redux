import Count from "./Count";
import Button from "./Button";

const Counter = ({ count, onIncrement, onDecrement }) => {
  return (
    <div className="flex flex-col items-center justify-center h-44 w-85 bg-white border border-gray-300 rounded-lg shadow-lg mx-auto my-4">
      <Count count={count} />
      <div className="flex space-x-4">
        <Button type="denger" handler={onDecrement}>
          Decrement
        </Button>
        <Button handler={onIncrement}>Increment</Button>
      </div>
    </div>
  );
};

export default Counter;
