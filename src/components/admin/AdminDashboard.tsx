import React from 'react';
import { getAppConfig, generateBuildInfo } from '../../utils/config';
import { SharedComponent } from '../shared/SharedComponent';

const AdminDashboard: React.FC = () => {
  const config = getAppConfig();
  const buildInfo = generateBuildInfo();

  return (
    <div className="dashboard">
      <h2>Admin Dashboard</h2>
      <p>This interface is only available in admin builds.</p>
      
      <div className="build-info">
        <h3>Build Information</h3>
        <p><strong>Build Type:</strong> {buildInfo.buildType}</p>
        <p><strong>Version:</strong> {buildInfo.version}</p>
        <p><strong>Timestamp:</strong> {buildInfo.timestamp}</p>
        <p><strong>Git Commit:</strong> {buildInfo.gitCommit}</p>
      </div>

      <div className="features">
        {config.features.map((feature, index) => (
          <div 
            key={index} 
            className={`feature-card ${
              ['User Management', 'System Settings', 'Analytics Dashboard'].includes(feature) 
                ? 'admin-feature' 
                : 'shared-feature'
            }`}
          >
            <h3>{feature}</h3>
            <p>
              {['User Management', 'System Settings', 'Analytics Dashboard'].includes(feature)
                ? 'Admin-only feature'
                : 'Shared across all builds'
              }
            </p>
          </div>
        ))}
      </div>

      <SharedComponent />
    </div>
  );
};

export default AdminDashboard;