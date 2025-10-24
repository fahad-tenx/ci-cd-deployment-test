import React from 'react';
import { apiClient } from '../../utils/api';

export const SharedComponent: React.FC = () => {
  const [status, setStatus] = React.useState('Not Connected');

  React.useEffect(() => {
    // Simulate API call to shared service
    const checkConnection = async () => {
      try {
        // This would be an actual API call in a real app
        setStatus('Connected to Shared Service');
      } catch (error) {
        setStatus('Connection Failed');
      }
    };

    checkConnection();
  }, []);

  return (
    <div className="feature-card shared-feature">
      <h3>Shared Component</h3>
      <p>This component is used by both admin and user builds.</p>
      <p><strong>Status:</strong> {status}</p>
      <p><em>Changes to this component should trigger deployment of both admin and user builds.</em></p>
    </div>
  );
};