"use client";
import { useEffect, useState } from "react";

export default function Dashboard() {
  const [ph, setPh] = useState(7.2);
  const [temp, setTemp] = useState(28);
  const [heater, setHeater] = useState(false);
  const [pump, setPump] = useState(true);
  const [lamp, setLamp] = useState(false);
  const [dirty, setDirty] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      const newPh = Number((Math.random() * 3 + 5).toFixed(1));
      const newTemp = Number((Math.random() * 8 + 24).toFixed(1));

      setPh(newPh);
      setTemp(newTemp);

      // simulasi air kotor
      setDirty(Math.random() > 0.7);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const phStatus =
    ph < 6.5 ? "pH rendah - Naikkan pH" :
    ph > 8 ? "pH tinggi - Turunkan pH" :
    "pH Normal";

  const tempStatus =
    temp < 26 ? "Suhu dingin - Naikkan suhu" :
    temp > 30 ? "Suhu panas - Turunkan suhu" :
    "Suhu Normal";

  return (
    <div className="min-h-screen bg-slate-950 text-white p-8">
      <h1 className="text-4xl font-bold text-blue-400 mb-8">
        Smart Aquarium Dashboard
      </h1>

      {/* Sensor Cards */}
      <div className="grid md:grid-cols-3 gap-6">

        <div className="bg-slate-800 p-6 rounded-2xl shadow-lg">
          <h2 className="text-xl text-cyan-400">pH Air</h2>
          <p className="text-5xl font-bold mt-3">{ph}</p>
          <p className="mt-2 text-gray-300">{phStatus}</p>
        </div>

        <div className="bg-slate-800 p-6 rounded-2xl shadow-lg">
          <h2 className="text-xl text-orange-400">Suhu Air</h2>
          <p className="text-5xl font-bold mt-3">{temp}°C</p>
          <p className="mt-2 text-gray-300">{tempStatus}</p>
        </div>

        <div className={`p-6 rounded-2xl shadow-lg ${dirty ? "bg-red-700" : "bg-green-700"}`}>
          <h2 className="text-xl">Kondisi Air</h2>
          <p className="text-3xl font-bold mt-3">
            {dirty ? "KOTOR ⚠️" : "BERSIH ✅"}
          </p>
        </div>

      </div>

      {/* Control Buttons */}
      <h2 className="text-2xl font-bold mt-10 mb-4 text-blue-300">
        Kontrol Perangkat
      </h2>

      <div className="grid md:grid-cols-3 gap-6">

        <div className="bg-slate-800 p-6 rounded-2xl">
          <h3 className="text-xl mb-4">Heater</h3>
          <button
            onClick={() => setHeater(!heater)}
            className={`w-full p-3 rounded-xl ${
              heater ? "bg-green-600" : "bg-gray-600"
            }`}
          >
            {heater ? "ON 🔥" : "OFF"}
          </button>
        </div>

        <div className="bg-slate-800 p-6 rounded-2xl">
          <h3 className="text-xl mb-4">Pompa Air</h3>
          <button
            onClick={() => setPump(!pump)}
            className={`w-full p-3 rounded-xl ${
              pump ? "bg-green-600" : "bg-gray-600"
            }`}
          >
            {pump ? "ON 💧" : "OFF"}
          </button>
        </div>

        <div className="bg-slate-800 p-6 rounded-2xl">
          <h3 className="text-xl mb-4">Lampu</h3>
          <button
            onClick={() => setLamp(!lamp)}
            className={`w-full p-3 rounded-xl ${
              lamp ? "bg-yellow-500" : "bg-gray-600"
            }`}
          >
            {lamp ? "ON 💡" : "OFF"}
          </button>
        </div>

      </div>

      {/* Alert Box */}
      <div className="mt-10 bg-slate-800 p-6 rounded-2xl">
        <h2 className="text-2xl text-red-400 font-bold mb-3">
          Alert System
        </h2>

        <ul className="space-y-2 text-gray-300">
          {ph < 6.5 && <li>⚠️ pH terlalu rendah</li>}
          {ph > 8 && <li>⚠️ pH terlalu tinggi</li>}
          {temp < 26 && <li>⚠️ Suhu terlalu dingin</li>}
          {temp > 30 && <li>⚠️ Suhu terlalu panas</li>}
          {dirty && <li>⚠️ Air kotor, ganti air / nyalakan filter</li>}
          {!dirty && ph >= 6.5 && ph <= 8 && temp >= 26 && temp <= 30 && (
            <li>✅ Semua kondisi normal</li>
          )}
        </ul>
      </div>
    </div>
  );
}