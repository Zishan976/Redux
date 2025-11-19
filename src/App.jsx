import Counter from "./Components/Counter";
import Stats from "./Components/Stats";
import { useDispatch, useSelector } from "react-redux";
import { decrement, increment } from "./features/counters/countersSlice";
import Posts from "./Components/Posts";

function App() {
  const counters = useSelector((state) => state.counters);
  const dispatch = useDispatch();

  const handleIncrement = (counterId) => {
    dispatch(increment(counterId));
  };

  const handleDecrement = (counterId) => {
    dispatch(decrement(counterId));
  };

  return (
    <>
      <h1 className="text-3xl text-center my-3 text-blue-950">
        Simple Counter application
      </h1>
      {counters.map((counter) => (
        <Counter
          key={counter.id}
          count={counter.value}
          onIncrement={() => handleIncrement(counter.id)}
          onDecrement={() => handleDecrement(counter.id)}
        />
      ))}
      <Stats
        totalCount={counters.reduce(
          (total, counter) => total + counter.value,
          0
        )}
      />
      <Posts />
    </>
  );
}

export default App;
