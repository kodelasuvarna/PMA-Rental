import React, { useEffect, useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const Dashboard = () => {
  const [stats, setStats] = useState({
    owners: 0,
    properties: 0,
    tenants: 0,
    contracts: 0,
    financialTransactions: 0,
    serviceTransactions: 0,
  });

  useEffect(() => {
    fetch("http://localhost:5000/dashboard_stats")
      .then((res) => res.json())
      .then((data) => setStats(data))
      .catch(console.error);
  }, []);

  const data = {
    labels: [
      "Owners",
      "Properties",
      "Tenants",
      "Contracts",
      "Financial Transactions",
      "Service Transactions",
    ],
    datasets: [
      {
        label: "Count",
        data: [
          stats.owners,
          stats.properties,
          stats.tenants,
          stats.contracts,
          stats.financialTransactions,
          stats.serviceTransactions,
        ],
        backgroundColor: [
          "#7fd3e0",
          "#6aa8ff",
          "#ffd76a",
          "#9b7bff",
          "#d3d3d3",
          "#ff82a9",
        ],
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top",
      },
    },
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1 style={{ marginBottom: "30px" }}>Dashboard</h1>

      <div style={{ width: "700px" }}>
        <Bar data={data} options={options} />
      </div>
    </div>
  );
};

export default Dashboard;