import React from 'react';
import { useDispatch } from 'react-redux';
import { updateWidget, removeWidget } from '@/store/slices/layoutSlice';
import { Widget } from '@/types';
import { Trash2, Copy } from 'lucide-react';
import ImageProperties from './properties/ImageProperties';
import VideoProperties from './properties/VideoProperties';
import TextProperties from './properties/TextProperties';

interface WidgetPropertiesProps {
  widget: Widget;
}

const WidgetProperties: React.FC<WidgetPropertiesProps> = ({ widget }) => {
  const dispatch = useDispatch();

  const handleUpdateData = (newData: any) => {
    dispatch(updateWidget({
      ...widget,
      data: { ...widget.data, ...newData },
    }));
  };

  const handleDuplicate = () => {
    // TODO: Implement duplicate widget
  };

  return (
    <div className="p-4">
      <div className="flex items-center justify-between mb-4 pb-3 border-b">
        <div>
          <h3 className="text-sm font-bold text-gray-800">Widget: {widget.type.toUpperCase()}</h3>
          <p className="text-xs text-gray-500 mt-1">{widget.id}</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={handleDuplicate}
            className="p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded"
            title="Duplicate"
          >
            <Copy className="w-4 h-4" />
          </button>
          <button
            onClick={() => dispatch(removeWidget(widget.id))}
            className="p-1 text-red-400 hover:text-red-600 hover:bg-red-50 rounded"
            title="Delete"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {widget.type === 'image' && <ImageProperties data={widget.data} onUpdate={handleUpdateData} />}
        {widget.type === 'video' && <VideoProperties data={widget.data} onUpdate={handleUpdateData} />}
        {widget.type === 'text' && <TextProperties data={widget.data} onUpdate={handleUpdateData} />}
      </div>

      <div className="mt-6 pt-4 border-t">
        <h4 className="text-xs font-bold text-gray-700 mb-3 uppercase">Posisi & Ukuran</h4>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">X</label>
            <input
              type="number"
              value={widget.x}
              onChange={(e) => dispatch(updateWidget({ ...widget, x: parseInt(e.target.value) }))}
              className="w-full px-2 py-1 border border-gray-200 rounded text-sm focus:outline-none focus:border-blue-500"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">Y</label>
            <input
              type="number"
              value={widget.y}
              onChange={(e) => dispatch(updateWidget({ ...widget, y: parseInt(e.target.value) }))}
              className="w-full px-2 py-1 border border-gray-200 rounded text-sm focus:outline-none focus:border-blue-500"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">Lebar</label>
            <input
              type="number"
              value={widget.w}
              onChange={(e) => dispatch(updateWidget({ ...widget, w: parseInt(e.target.value) }))}
              className="w-full px-2 py-1 border border-gray-200 rounded text-sm focus:outline-none focus:border-blue-500"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">Tinggi</label>
            <input
              type="number"
              value={widget.h}
              onChange={(e) => dispatch(updateWidget({ ...widget, h: parseInt(e.target.value) }))}
              className="w-full px-2 py-1 border border-gray-200 rounded text-sm focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default WidgetProperties;
