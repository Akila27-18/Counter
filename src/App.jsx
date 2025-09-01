import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);

  const increase = () => setCount(count + 1);
  const decrease = () => setCount(count - 1);
  const reset = () => setCount(0);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 text-gray-800 p-4">
      <h1 className="text-4xl font-bold mb-8 text-balance text-center">
        Counter App
      </h1>

      <div className="bg-white p-8 rounded-2xl shadow-surface w-80 text-center">
        <h2 className="text-6xl font-mono mb-6">{count}</h2>

        <div className="flex gap-3 justify-center">
          <button
            onClick={decrease}
            className="px-5 py-2 rounded-xl bg-red-500 text-white font-medium hover:bg-red-600 transition"
          >
            Decrease
          </button>

          <button
            onClick={reset}
            className="px-5 py-2 rounded-xl bg-gray-400 text-white font-medium hover:bg-gray-500 transition"
          >
            Reset
          </button>

          <button
            onClick={increase}
            className="px-5 py-2 rounded-xl bg-green-500 text-white font-medium hover:bg-green-600 transition"
          >
            Increase
          </button>
        </div>
      </div>
    </div>
  );
}
