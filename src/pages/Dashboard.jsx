import React, { useState, useEffect } from 'react';
import { fetchAeratorData } from '../services/thingspeakService';
import { toggleRelay } from '../services/esp32Service';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Loader } from '../components/Loader';
import { ErrorMessage } from '../components/ErrorMessage';
import { ActionableInsights } from '../components/ActionableInsights';
import { Activity, Thermometer, Droplets, Power, AlertTriangle } from 'lucide-react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import { Line } from 'react-chartjs-2';

// Register Chart.js components
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const Dashboard = () => {
  const [sensorData, setSensorData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState(null);
  
  const [relayStatus, setRelayStatus] = useState('UNKNOWN'); // 'ON', 'OFF', 'UNKNOWN'
  const [relayMessage, setRelayMessage] = useState('');

  const loadData = async () => {
    try {
      const response = await fetchAeratorData();
      if (response.success && response.data.length > 0) {
        setSensorData(response.data);
        setApiError(null);
      } else {
        setSensorData([]);
        setApiError(response.error || "No valid data retrieved.");
      }
    } catch (err) {
      setApiError("Unexpected error loading sensor data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
    // Auto-refresh every 15 seconds
    const interval = setInterval(() => {
      loadData();
    }, 15000);

    return () => clearInterval(interval);
  }, []);

  const handleToggle = async (state) => {
    setRelayMessage(`Sending ${state.toUpperCase()} command...`);
    const res = await toggleRelay(state);
    if (res.success) {
      setRelayStatus(state.toUpperCase());
      setRelayMessage(`Success: ${res.message}`);
    } else {
      setRelayMessage(`Error: ${res.message}`);
    }
    
    // Clear message after 5 seconds
    setTimeout(() => setRelayMessage(''), 5000);
  };

  if (loading && sensorData.length === 0) {
    return <Loader message="Connecting to ThingSpeak Stream..." />;
  }

  // Derive latest metrics
  const latestData = sensorData.length > 0 ? sensorData[sensorData.length - 1] : { do: 0, temp: 0 };
  const doStatus = latestData.do < 5 ? 'LOW OXYGEN' : (sensorData.length > 0 ? 'NORMAL' : 'UNKNOWN');

  // Chart configuration
  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'top' },
      title: { display: false }
    },
    scales: {
      y: { beginAtZero: true }
    }
  };

  const chartData = {
    labels: sensorData.map(d => d.time),
    datasets: [
      {
        label: 'Dissolved Oxygen (mg/L)',
        data: sensorData.map(d => d.do),
        borderColor: '#6C5CE7',
        backgroundColor: 'rgba(108, 92, 231, 0.5)',
        tension: 0.3
      },
      {
        label: 'Temperature (°C)',
        data: sensorData.map(d => d.temp),
        borderColor: '#FF7675',
        backgroundColor: 'rgba(255, 118, 117, 0.5)',
        tension: 0.3
      }
    ]
  };

  const statusCardStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    padding: '1.5rem',
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--text-dark)' }}>Live Dashboard</h1>
        {loading && <span style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>Refreshing...</span>}
      </div>

      {apiError && <ErrorMessage error={apiError} />}

      <ActionableInsights />

      {/* Metrics Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        <Card noPadding>
          <div style={statusCardStyle}>
            <div style={{ padding: '1rem', backgroundColor: 'rgba(108, 92, 231, 0.1)', borderRadius: '50%', color: 'var(--primary)' }}>
              <Droplets size={32} />
            </div>
            <div>
              <p style={{ color: 'var(--text-light)', fontWeight: '600' }}>Dissolved Oxygen</p>
              <h2 style={{ fontSize: '2rem', fontWeight: 'bold' }}>{latestData.do.toFixed(2)} <span style={{fontSize: '1rem'}}>mg/L</span></h2>
            </div>
          </div>
        </Card>

        <Card noPadding>
          <div style={statusCardStyle}>
            <div style={{ padding: '1rem', backgroundColor: 'rgba(255, 118, 117, 0.1)', borderRadius: '50%', color: 'var(--danger)' }}>
              <Thermometer size={32} />
            </div>
            <div>
              <p style={{ color: 'var(--text-light)', fontWeight: '600' }}>Water Temperature</p>
              <h2 style={{ fontSize: '2rem', fontWeight: 'bold' }}>{latestData.temp.toFixed(2)} <span style={{fontSize: '1rem'}}>°C</span></h2>
            </div>
          </div>
        </Card>

        <Card noPadding>
          <div style={{...statusCardStyle, backgroundColor: doStatus === 'LOW OXYGEN' ? '#FFEE0011' : (doStatus === 'NORMAL' ? '#00B89411' : '#FAFAFA') }}>
            <div style={{ padding: '1rem', backgroundColor: '#FFF', borderRadius: '50%', color: doStatus === 'LOW OXYGEN' ? 'var(--warning)' : (doStatus === 'NORMAL' ? 'var(--success)' : 'var(--text-light)') }}>
              {doStatus === 'LOW OXYGEN' ? <AlertTriangle size={32} /> : <Activity size={32} />}
            </div>
            <div>
              <p style={{ color: 'var(--text-light)', fontWeight: '600' }}>System Status</p>
              <h2 style={{ fontSize: '1.75rem', fontWeight: 'bold', color: doStatus === 'LOW OXYGEN' ? '#E1B12C' : (doStatus === 'NORMAL' ? 'var(--success)' : 'inherit') }}>
                {doStatus}
              </h2>
            </div>
          </div>
        </Card>
      </div>

      {/* Main Chart */}
      <Card title="Sensor Data Trend (Last 20 updates)" style={{ marginBottom: '2rem' }}>
        {sensorData.length > 0 ? (
          <div style={{ height: '400px' }}>
            <Line options={chartOptions} data={chartData} />
          </div>
        ) : (
          <div style={{ height: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-light)' }}>
            <p>No valid data to display</p>
          </div>
        )}
      </Card>

      {/* ESP32 Controls */}
      <Card title={<><Power size={20} style={{marginRight: '8px', verticalAlign: 'middle'}}/> Aerator Manual Override</>}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'flex-start' }}>
          <p style={{ color: 'var(--text-light)' }}>
            Manually trigger the ESP32 relays to start or stop the aerator motor over the local network. 
            <strong> Ensure you are on the same network as the device.</strong>
          </p>
          
          <div style={{ display: 'flex', gap: '1rem' }}>
            <Button variant="primary" onClick={() => handleToggle('on')}>Turn Motor ON</Button>
            <Button variant="danger" onClick={() => handleToggle('off')}>Turn Motor OFF</Button>
          </div>

          {relayMessage && (
            <div style={{ marginTop: '1rem', padding: '0.75rem', backgroundColor: '#F8F9FA', borderLeft: '4px solid var(--primary)', width: '100%' }}>
              {relayMessage}
            </div>
          )}
        </div>
      </Card>

    </div>
  );
};

export default Dashboard;
