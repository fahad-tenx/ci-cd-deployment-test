// Shared configuration utility - simulates your vs-socket util files
export interface AppConfig {
  buildType: 'admin' | 'user';
  environment: string;
  features: string[];
}

export const getAppConfig = (): AppConfig => {
  const buildType = (process.env.REACT_APP_BUILD_TYPE as 'admin' | 'user') || 'user';
  const environment = process.env.NODE_ENV || 'development';
  
  return {
    buildType,
    environment,
    features: getFeaturesByBuildType(buildType)
  };
};

export const getFeaturesByBuildType = (buildType: 'admin' | 'user'): string[] => {
  const sharedFeatures = ['Authentication', 'Shared Utils', 'API Client'];
  
  if (buildType === 'admin') {
    return [...sharedFeatures, 'User Management', 'System Settings', 'Analytics Dashboard'];
  } else {
    return [...sharedFeatures, 'User Profile', 'Basic Dashboard', 'Notifications'];
  }
};

export const generateBuildInfo = () => {
  return {
    timestamp: new Date().toISOString(),
    version: process.env.REACT_APP_VERSION || '1.0.0',
    buildType: process.env.REACT_APP_BUILD_TYPE || 'user',
    gitCommit: process.env.REACT_APP_GIT_SHA || 'local-dev'
  };
};