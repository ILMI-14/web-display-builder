import React, { useEffect, useState } from 'react';
import { Provider } from 'react-redux';
import { store } from './store';
import TopBar from './components/TopBar/TopBar';
import Sidebar from './components/Sidebar/Sidebar';
import Canvas from './components/Canvas/Canvas';
import PropertyPanel from './components/PropertyPanel/PropertyPanel';
import { useLocalStorage } from './hooks';
import { Layout } from './types';
import { generateLayoutId } from './utils';

const AppContent: React.FC = () => {
  const [layouts, setLayouts] = useLocalStorage<Layout[]>('web-display-layouts', []);
  const [showPropertyPanel, setShowPropertyPanel] = useState(true);

  useEffect(() => {
    if (layouts.length === 0) {
      const defaultLayout: Layout = {
        id: generateLayoutId(),
        name: 'Layout Baru',
        description: 'Layout display pertama Anda',
        widgets: [],
        backgroundColor: '#ffffff',
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };
      setLayouts([defaultLayout]);
    }
  }, []);

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <TopBar onTogglePanel={() => setShowPropertyPanel(!showPropertyPanel)} />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <Canvas />
        {showPropertyPanel && <PropertyPanel />}
      </div>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
};

export default App;
