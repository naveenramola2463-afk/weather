import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const WeatherChart = ({ forecastData }) => {
  const data = {
    labels: forecastData.map(item => item.dt_txt.slice(11, 16)),
    datasets: [{
      label: 'Temp (°C)',
      data: forecastData.map(item => item.main.temp),
      borderColor: '#e879f9',
      backgroundColor: 'rgba(232, 121, 249, 0.2)',
      tension: 0.4,
      pointBorderColor: '#fff',
      pointBackgroundColor: '#e879f9',
    }]
  };

  const options = {
    responsive: true,
    plugins: { legend: { labels: { color: 'white' } } },
    scales: { y: { ticks: { color: 'white' } }, x: { ticks: { color: 'white' } } }
  };

  return (
    <div className="chart-container" style={{ padding: '20px', background: 'rgba(255,255,255,0.05)', borderRadius: '20px', marginTop: '20px' }}>
      <Line data={data} options={options} />
    </div>
  );
};
export default WeatherChart;