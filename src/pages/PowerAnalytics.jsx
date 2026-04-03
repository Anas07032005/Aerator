import React, { useState, useEffect } from 'react';
import { Card } from '../components/Card';
import { Zap, IndianRupee, TrendingDown, Loader2, ThermometerSun, Waves } from 'lucide-react';
import { fetchHistoricalData } from '../services/thingspeakService';

const PowerAnalytics = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  // Constants
  const MOTOR_WATTAGE = 250; // W
  const RATE_PER_UNIT = 7; // ₹

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      const res = await fetchHistoricalData(1); // Load latest 1 day history for analytics
      if (res.success) {
        setHistory(res.data);
      }
      setLoading(false);
    };
    loadData();
  }, []);

  // Calculate dynamic active hours based on DO < 5
  // Each reading is approx 15 seconds apart if ThingSpeak is frequent, but we just assume dynamic averages.
  const totalReadings = history.length;
  const activeReadings = history.filter(d => d.do < 5).length;
  const smartPercentage = totalReadings > 0 ? activeReadings / totalReadings : (8/24); // Fallback to 33% 
  const SMART_HOURS_PER_DAY = 24 * smartPercentage;

  const tradMonthlyUnits = ((MOTOR_WATTAGE * 24) / 1000) * 30;
  const smartMonthlyUnits = ((MOTOR_WATTAGE * SMART_HOURS_PER_DAY) / 1000) * 30;
  
  const savedUnits = (tradMonthlyUnits - smartMonthlyUnits).toFixed(0);
  const savedCost = ((tradMonthlyUnits - smartMonthlyUnits) * RATE_PER_UNIT).toFixed(2);
  const efficiencyGain = totalReadings > 0 ? (100 - (smartPercentage * 100)).toFixed(0) : "66";

  const statCardStyle = {
    padding: '1.5rem',
    borderRadius: 'var(--radius-md)',
    boxShadow: 'var(--shadow-sm)',
    backgroundColor: '#FFF',
    border: '1px solid #EAEAEA',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
    flex: '1',
    minWidth: '200px'
  };

  const tableStyle = {
    width: '100%',
    borderCollapse: 'collapse',
    marginTop: '1rem',
    fontSize: '0.9rem'
  };

  const thtdStyle = {
    padding: '1rem',
    textAlign: 'left',
    borderBottom: '1px solid #EAEAEA'
  };

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--text-dark)' }}>Power & Data History</h1>
        <p style={{ color: 'var(--text-light)', marginTop: '0.5rem' }}>View efficiency gains backed by real historical records.</p>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '2rem' }}>
        <div style={{...statCardStyle, backgroundColor: '#F8F9FA'}}>
          <div style={{ color: 'var(--text-light)', fontWeight: '600' }}><TrendingDown size={20} style={{verticalAlign: 'bottom', marginRight: '4px'}}/> Estimated Energy Saved / Mo</div>
          <h2 style={{ fontSize: '2.5rem', color: 'var(--success)', fontWeight: 'bold' }}>{savedUnits} <span style={{fontSize: '1rem', color: 'var(--text-light)'}}>kWh</span></h2>
        </div>

        <div style={{...statCardStyle, backgroundColor: '#F8F9FA'}}>
          <div style={{ color: 'var(--text-light)', fontWeight: '600' }}><IndianRupee size={20} style={{verticalAlign: 'bottom', marginRight: '4px'}}/> Cost Saved / Month</div>
          <h2 style={{ fontSize: '2.5rem', color: 'var(--primary)', fontWeight: 'bold' }}>₹{savedCost}</h2>
        </div>

        <div style={{...statCardStyle, backgroundColor: 'rgba(108, 92, 231, 0.05)' }}>
          <div style={{ color: 'var(--text-light)', fontWeight: '600' }}><Zap size={20} style={{verticalAlign: 'bottom', marginRight: '4px'}}/> Efficiency Target</div>
          <h2 style={{ fontSize: '2.5rem', color: 'var(--primary)', fontWeight: 'bold' }}>{efficiencyGain}% <span style={{fontSize: '1rem', color: 'var(--text-light)'}}>less usage</span></h2>
        </div>
      </div>

      <Card title="Historical Data Log">
        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '2rem' }}>
            <Loader2 className="animate-spin" size={32} color="var(--primary)" />
          </div>
        ) : history.length === 0 ? (
          <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-light)' }}>
            No historical data found.
          </div>
        ) : (
          <div style={{ overflowX: 'auto', maxHeight: '400px', overflowY: 'auto' }}>
            <table style={tableStyle}>
              <thead style={{ position: 'sticky', top: 0, backgroundColor: '#FFF', zIndex: 1 }}>
                <tr>
                  <th style={thtdStyle}>Time Modified</th>
                  <th style={thtdStyle}><Waves size={16} style={{verticalAlign: 'text-bottom'}}/> DO Level</th>
                  <th style={thtdStyle}><ThermometerSun size={16} style={{verticalAlign: 'text-bottom'}}/> Temp</th>
                  <th style={thtdStyle}>Status</th>
                  <th style={thtdStyle}>Action Suggested</th>
                </tr>
              </thead>
              <tbody>
                {history.slice().reverse().map((row, idx) => {
                  const isSafe = row.do >= 5;
                  return (
                    <tr key={idx}>
                      <td style={thtdStyle}>{new Date(row.timestamp).toLocaleString()}</td>
                      <td style={{...thtdStyle, fontWeight: '600', color: isSafe ? 'var(--success)' : 'var(--danger)'}}>
                        {row.do.toFixed(2)} mg/L
                      </td>
                      <td style={thtdStyle}>{row.temp.toFixed(2)} °C</td>
                      <td style={{...thtdStyle, color: isSafe ? 'var(--success)' : 'var(--danger)'}}>
                        {isSafe ? 'Optimal' : 'CRITICAL LOW'}
                      </td>
                      <td style={{...thtdStyle, fontWeight: '500'}}>
                        {isSafe ? 'Motor OFF' : 'Motor ON'}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>
      
      <style>{`
        @keyframes spin { 100% { transform: rotate(360deg); } }
        .animate-spin { animation: spin 1s linear infinite; }
      `}</style>
    </div>
  );
};

export default PowerAnalytics;
