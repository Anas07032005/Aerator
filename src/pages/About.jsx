import React from 'react';
import { Card } from '../components/Card';
import { Users, BookOpen } from 'lucide-react';

const About = () => {
  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: '800', color: 'var(--primary)', marginBottom: '1rem' }}>About the Project</h1>
        <p style={{ color: 'var(--text-light)', fontSize: '1.2rem' }}>
          Smart Aerator System: Intelligent monitoring for optimized energy efficiency
        </p>
      </div>

      <Card title={<><Users size={20} style={{marginRight: '8px', verticalAlign: 'middle'}}/> Project Team</>} style={{ marginBottom: '2rem' }}>
        <div style={{ padding: '0.5rem' }}>
          <h4 style={{ color: 'var(--text-dark)', marginBottom: '0.5rem' }}>Core Developers</h4>
          <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', color: 'var(--text-light)', marginBottom: '1.5rem' }}>
            <li>F.Anasul Kamileen</li>
            <li>C.Sabeel Ahmed</li>
            <li>K.Mohammed Farhan</li>
            <li>T.Ashfaque Ahmed</li>
          </ul>

          <h4 style={{ color: 'var(--text-dark)', marginBottom: '0.5rem' }}>Project Mentor</h4>
          <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', color: 'var(--text-light)' }}>
            <li>Dr.B.A.Mohammed Hashim</li>
          </ul>
        </div>
      </Card>

      <Card title={<><BookOpen size={20} style={{marginRight: '8px', verticalAlign: 'middle'}}/> Project Description</>}>
        <div style={{ padding: '0.5rem', lineHeight: '1.8' }}>
          <p style={{ marginBottom: '1rem' }}>
            The <strong>Smart Aerator System</strong> is an IoT-based solution designed to revolutionize aquaculture and wastewater treatment. Traditional aerators run 24/7, leading to massive energy wastage and high operational costs. Our system addresses this by integrating real-time sensors to monitor Dissolved Oxygen (DO) and Temperature levels.
          </p>
          <p>
            An ESP32 microcontroller processes these inputs and dynamically toggles the aerator motors via relays only when DO levels fall below optimal thresholds. With an intuitive React dashboard and ThingSpeak integration, users can monitor trends, override controls, and visualize estimated power savings through actionable analytics.
          </p>
        </div>
      </Card>
    </div>
  );
};

export default About;
