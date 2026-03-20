import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { useState } from "react";

export default function App() {
  const [height, setHeight] = useState(0);
  const [velocity, setVelocity] = useState(0);
  const [fuel, setFuel] = useState(100);
  const [data, setData] = useState([]);
 const launchRocket = () => {
  let h = 0;
  let v = 0;
  let f = 100;

  const g = 9.8;
  const thrust = 30;
  const dragCoefficient = 0.02;

  const interval = setInterval(() => {
    let drag = dragCoefficient * v * v;

    if (v > 0) drag = -drag;

    if (f > 0) {
      v += (thrust - g + drag);
      f -= 0.5;
    } else {
      v += (-g + drag);
    }

    h += v;

    if (h <= 0) {
      h = 0;
      clearInterval(interval);
    }

    setHeight(Math.floor(h));
    setData(prev => [...prev, {
  time: prev.length,
  height: h,
  velocity: v
}]);
    setVelocity(Math.floor(v));
    setFuel(Math.max(0, Math.floor(f)));
  }, 100);
};  

  return (
<div className="bg-red-500 text-white min-h-screen">

    <h1 className="text-4xl font-bold mb-6 text-center">
      🚀 Rocket Mission Control
    </h1>

    <div className="flex justify-center mb-6">
      <button 
        onClick={launchRocket}
        className="bg-blue-500 px-6 py-3 rounded-xl text-lg hover:bg-blue-600 transition"
      >
        Launch Rocket
      </button>
    </div>

    {/* DATA CARDS */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

      <div className="bg-gray-900 p-6 rounded-2xl shadow-lg text-center">
        <h2 className="text-gray-400">Altitude</h2>
        <p className="text-2xl font-bold">{height} m</p>
      </div>

      <div className="bg-gray-900 p-6 rounded-2xl shadow-lg text-center">
        <h2 className="text-gray-400">Velocity</h2>
        <p className="text-2xl font-bold">{velocity} m/s</p>
      </div>

      <div className="bg-gray-900 p-6 rounded-2xl shadow-lg text-center">
        <h2 className="text-gray-400">Fuel</h2>
        <p className="text-2xl font-bold">{fuel} %</p>
      </div>

    </div>

    {/* GRAPH SECTION */}
    <div className="bg-gray-900 p-6 rounded-2xl shadow-lg flex justify-center">
      <LineChart width={900} height={350} data={data}>
        <CartesianGrid stroke="#444" />
        <XAxis dataKey="time" stroke="#aaa" />
        <YAxis stroke="#aaa" />
        <Tooltip />
        <Line type="monotone" dataKey="height" stroke="#00ffcc" strokeWidth={2} />
        <Line type="monotone" dataKey="velocity" stroke="#ff4d4d" strokeWidth={2} />
      </LineChart>
    </div>

  </div>
);
}