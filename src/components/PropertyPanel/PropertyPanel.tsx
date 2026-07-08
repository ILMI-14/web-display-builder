import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '@/store';
import WidgetProperties from './WidgetProperties';

const PropertyPanel: React.FC = () => {
  const { currentLayout, selectedWidgetId } = useSelector((state: RootState) => state.layout);

  const selectedWidget = currentLayout?.widgets.find(w => w.id === selectedWidgetId);

  return (
    <div className="w-80 bg-white border-l border-gray-200 overflow-y-auto">
      <div className="p-4 border-b border-gray-200">
        <h2 className="text-lg font-bold text-gray-800">⚙️ Properti</h2>
      </div>

      {selectedWidget ? (
        <div>
          <WidgetProperties widget={selectedWidget} />
        </div>
      ) : (
        <div className="p-6 text-center">
          <p className="text-gray-500 text-sm">Pilih widget untuk edit properti</p>
        </div>
      )}

      {!selectedWidget && currentLayout && (
        <div className="p-4 border-t border-gray-200">
          <h3 className="text-sm font-bold text-gray-700 mb-3">Layout</h3>
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Background Color</label>
              <input
                type="color"
                defaultValue={currentLayout.backgroundColor || '#ffffff'}
                className="w-full h-10 rounded cursor-pointer"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Deskripsi</label>
              <textarea
                defaultValue={currentLayout.description || ''}
                className="w-full p-2 text-sm border border-gray-200 rounded focus:outline-none focus:border-blue-500"
                rows={3}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PropertyPanel;
