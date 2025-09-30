import React, { useState } from "react";
import { format, parseISO } from "date-fns"; 
import './App.css'

const App: React.FC = () => {
  const [paymentDate, setPaymentDate] = useState<string>("");
  const [kWhReceived, setKWhReceived] = useState<number | string>(""); 
  const [energyConsumed, setEnergyConsumed] = useState<number>(0);
  const [message, setMessage] = useState<string>("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!paymentDate || !kWhReceived) {
      setMessage("Please fill in both fields.");
      return;
    }

    const kWh = Number(kWhReceived);
    if (isNaN(kWh) || kWh <= 0) {
      setMessage("Please enter a valid kWh value.");
      return;
    }

    setEnergyConsumed(kWh);
    setMessage(`Energy of ${kWh} kWh successfully logged!`);

    if (kWh >= 50) {
      notifyUser("Energy consumption has reached 50 kWh. Consider recharging!");
    } else if (kWh <= 20) {
      notifyUser("Warning: Your energy consumption is below 20 kWh. Please recharge.");
    }
  }

  const notifyUser = (message: string) => {
    if (Notification.permission === "granted") {
      new Notification(message);
    } else {
      Notification.requestPermission().then(permission => {
        if (permission === "granted") {
          new Notification(message);
        }
      });
    }
  };

  return (
    <div className="max-w-lg mx-auto p-4">
      <h1 className="text-2xl font-semibold text-center mb-4">Energy Consumption Tracker</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="paymentDate" className="block text-sm font-medium text-gray-700">Payment Date</label>
          <input
            type="date"
            id="paymentDate"
            value={paymentDate}
            onChange={(e) => setPaymentDate(e.target.value)}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md"
          />
        </div>

        <div>
          <label htmlFor="kWhReceived" className="block text-sm font-medium text-gray-700">kWh Received</label>
          <input
            type="number"
            id="kWhReceived"
            value={kWhReceived}
            onChange={(e) => setKWhReceived(e.target.value)}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md"
          />
        </div>

        <button type="submit" className="w-full py-2 bg-blue-600 text-white rounded-md">Submit</button>
      </form>

      {message && <div className="mt-4 text-center">{message}</div>}

      <div className="mt-6">
        <h3 className="text-xl font-medium">Energy Consumed: {energyConsumed} kWh</h3>
      </div>
    </div>
  );
};

export default App;
