import { useState } from "react"; // [cite: 149]

function App() {
  // Define states [cite: 151]
  const [count, setCount] = useState(0);
  const [history, setHistory] = useState([]);

  const handleUpdate = (newValue) => {
    setCount(newValue);
    // Add the new value to the start of the history array [cite: 242]
    setHistory([newValue, ...history]);
  };

  const reset = () => {
    setCount(0);
    setHistory([]); // Clear the history [cite: 242]
  };

  return (
    <div className="p-8 max-w-md mx-auto bg-white rounded-xl shadow-md space-y-4">
      <h1 className="text-2xl font-bold">Counter: {count}</h1>{" "}
      {/* [cite: 155] */}
      <div className="flex gap-4">
        {/* Buttons to update state [cite: 156] */}
        <button
          onClick={() => handleUpdate(count + 1)}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Increment
        </button>
        <button
          onClick={() => handleUpdate(count - 1)}
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          Decrement
        </button>
        <button
          onClick={reset}
          className="bg-gray-500 text-white px-4 py-2 rounded"
        >
          Reset
        </button>
      </div>
      <div className="mt-6">
        <h2 className="font-semibold border-b">Past Counts (History):</h2>
        <ul className="list-disc pl-5 mt-2">
          {/* Map through the array to display each item  */}
          {history.map((item, index) => (
            <li key={index} className="text-gray-600">
              Value: {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
