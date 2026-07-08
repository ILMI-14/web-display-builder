import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Plus, Image, Video, Type, Grid3x3, Circle, Zap } from 'lucide-react';
import { addWidget } from '@/store/slices/layoutSlice';
import { RootState } from '@/store';
import { Widget, WidgetType } from '@/types';
import { generateWidgetId } from '@/utils';

const WIDGET_TYPES: Array<{ type: WidgetType; label: string; icon: React.ReactNode; color: string }> = [
  { type: 'image', label: 'Foto', icon: <Image className="w-5 h-5" />, color: 'bg-blue-500' },
  { type: 'video', label: 'Video', icon: <Video className="w-5 h-5" />, color: 'bg-red-500' },
  { type: 'text', label: 'Teks', icon: <Type className="w-5 h-5" />, color: 'bg-gray-500' },
  { type: 'gallery', label: 'Galeri', icon: <Grid3x3 className="w-5 h-5" />, color: 'bg-green-500' },
  { type: 'carousel', label: 'Carousel', icon: <Zap className="w-5 h-5" />, color: 'bg-purple-500' },
  { type: 'shape', label: 'Bentuk', icon: <Circle className="w-5 h-5" />, color: 'bg-yellow-500' },
];

const Sidebar: React.FC = () => {
  const dispatch = useDispatch();
  const { currentLayout } = useSelector((state: RootState) => state.layout);
  const [expandedCategory, setExpandedCategory] = useState<string | null>('widgets');

  const handleAddWidget = (type: WidgetType) => {
    const newWidget: Widget = {
      id: generateWidgetId(),
      type,
      x: 0,
      y: 0,
      w: 4,
      h: 4,
      data: getDefaultWidgetData(type),
    };
    dispatch(addWidget(newWidget));
  };

  const getDefaultWidgetData = (type: WidgetType) => {
    switch (type) {
      case 'image':
        return { src: '', alt: '', objectFit: 'cover', borderRadius: 0 };
      case 'video':
        return { src: '', isYoutube: false, autoPlay: false, muted: false, loop: false, controls: true };
      case 'text':
        return { content: 'Teks Baru', fontSize: 16, textAlign: 'left', color: '#000000' };
      case 'gallery':
        return { images: [], autoPlay: false, autoPlayInterval: 3000, showThumbnails: true };
      case 'carousel':
        return { items: [], autoPlay: false, autoPlayInterval: 3000, showArrows: true, showDots: true };
      case 'shape':
        return { shape: 'rectangle', fillColor: '#3B82F6', borderColor: '#000000', borderWidth: 2 };
      case 'button':
        return { label: 'Tombol', backgroundColor: '#3B82F6', textColor: '#FFFFFF', borderRadius: 4 };
      default:
        return {};
    }
  };

  return (
    <div className="w-64 bg-white border-r border-gray-200 overflow-y-auto">
      <div className="p-4 border-b border-gray-200">
        <h2 className="text-lg font-bold text-gray-800 mb-2">🎨 Web Display</h2>
        <p className="text-sm text-gray-500">Builder Pro</p>
      </div>

      <div className="p-4 bg-blue-50 border-b border-gray-200">
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Total Widget:</span>
            <span className="font-bold text-blue-600">{currentLayout?.widgets.length || 0}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Layout:</span>
            <span className="font-bold text-blue-600">{currentLayout?.name}</span>
          </div>
        </div>
      </div>

      <div className="p-4">
        <div className="mb-4">
          <button
            onClick={() => setExpandedCategory(expandedCategory === 'widgets' ? null : 'widgets')}
            className="flex items-center justify-between w-full px-3 py-2 rounded bg-gray-100 hover:bg-gray-200 font-semibold text-sm"
          >
            <span className="flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Widget
            </span>
            <span>{expandedCategory === 'widgets' ? '−' : '+'}</span>
          </button>
        </div>

        {expandedCategory === 'widgets' && (
          <div className="space-y-2">
            {WIDGET_TYPES.map((widget) => (
              <button
                key={widget.type}
                onClick={() => handleAddWidget(widget.type)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded text-white text-sm font-semibold transition-all hover:shadow-lg ${widget.color}`}
              >
                {widget.icon}
                <span>{widget.label}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="p-4 border-t border-gray-200">
        <h3 className="text-sm font-bold text-gray-700 mb-3">📋 Template</h3>
        <div className="space-y-2">
          <button className="w-full px-3 py-2 text-left text-sm rounded border border-gray-200 hover:bg-gray-50">Gallery Foto</button>
          <button className="w-full px-3 py-2 text-left text-sm rounded border border-gray-200 hover:bg-gray-50">Video Showcase</button>
          <button className="w-full px-3 py-2 text-left text-sm rounded border border-gray-200 hover:bg-gray-50">Portfolio</button>
        </div>
      </div>

      <div className="p-4 border-t border-gray-200 bg-yellow-50">
        <h3 className="text-sm font-bold text-gray-700 mb-2">💡 Tips</h3>
        <p className="text-xs text-gray-600 leading-relaxed">
          Drag widget ke canvas untuk mengubah ukuran dan posisi. Klik untuk edit properti.
        </p>
      </div>
    </div>
  );
};

export default Sidebar;
