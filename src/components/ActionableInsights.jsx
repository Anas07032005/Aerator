import React, { useState, useEffect } from 'react';
import { Card } from './Card';
import { Lightbulb, Info, AlertTriangle, Loader2 } from 'lucide-react';
import { fetchHistoricalData } from '../services/thingspeakService';

export const ActionableInsights = () => {
  const [insights, setInsights] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const analyzeData = async () => {
      setLoading(true);
      const res = await fetchHistoricalData(2); // look at past 48 hours for advice
      if (res.success && res.data.length > 0) {
        const history = res.data;
        const newInsights = [];

        const avgDo = history.reduce((sum, d) => sum + d.do, 0) / history.length;
        const avgTemp = history.reduce((sum, d) => sum + d.temp, 0) / history.length;
        
        // Count consecutive low DO events
        let lowDoCount = history.filter(d => d.do < 5).length;
        const lowDoPercent = (lowDoCount / history.length) * 100;

        // Actionable Logic Heuristics
        if (lowDoPercent > 50) {
          newInsights.push({
            type: 'danger',
            icon: <AlertTriangle size={20} className="text-danger" />,
            text: `High Oxygen Deficit detected. The motor ran >50% of the time in the last 48 hours (Avg DO: ${avgDo.toFixed(2)} mg/L). Consider manual inspection of the pond or feeding lines.`
          });
        } else if (lowDoPercent < 10) {
          newInsights.push({
            type: 'success',
            icon: <Lightbulb size={20} className="text-success" />,
            text: `Excellent water quality efficiency! Motor runtime was minimal (${~~lowDoPercent}%). You are saving maximum electricity.`
          });
        }

        if (avgTemp > 30) {
          newInsights.push({
            type: 'warning',
            icon: <Info size={20} className="text-warning" />,
            text: `Water temperature is consistently high (${avgTemp.toFixed(1)}°C). Warm water holds less oxygen. Expect higher motor activity in the coming days.`
          });
        }

        if (newInsights.length === 0) {
          newInsights.push({
            type: 'info',
            icon: <Info size={20} className="text-primary" />,
            text: `The ecosystem is stable. DO and Temperature have remained balanced near optimal levels.`
          });
        }

        setInsights(newInsights);
      } else {
        setInsights([{
          type: 'info',
          icon: <Info size={20} className="text-primary" />,
          text: `Awaiting sufficient data to generate actionable insights.`
        }]);
      }
      setLoading(false);
    };
    analyzeData();
  }, []);

  return (
    <Card title="Actionable Insights" style={{ marginBottom: '2rem' }}>
      {loading ? (
        <div style={{ padding: '2rem', display: 'flex', justifyContent: 'center', color: 'var(--primary)' }}>
           <Loader2 className="animate-spin" size={24} /> 
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
          {insights.map((insight, idx) => {
            const colors = {
              success: 'rgba(39, 174, 96, 0.1)',
              warning: 'rgba(243, 156, 18, 0.1)',
              danger: 'rgba(231, 76, 60, 0.1)',
              info: 'rgba(108, 92, 231, 0.1)'
            };
            const textColors = {
               success: '#27ae60',
               warning: '#f39c12',
               danger: '#e74c3c',
               info: 'var(--primary)'
            };

            return (
              <div key={idx} style={{ 
                display: 'flex', 
                alignItems: 'flex-start', 
                gap: '1rem', 
                padding: '1rem', 
                backgroundColor: colors[insight.type],
                borderRadius: 'var(--radius-md)'
              }}>
                <div style={{ color: textColors[insight.type] }}>
                  {insight.icon}
                </div>
                <div style={{ color: 'var(--text-dark)', fontSize: '0.95rem', lineHeight: '1.5' }}>
                  {insight.text}
                </div>
              </div>
            );
          })}
        </div>
      )}
      <style>{`
        @keyframes spin { 100% { transform: rotate(360deg); } }
        .animate-spin { animation: spin 1s linear infinite; }
      `}</style>
    </Card>
  );
};
