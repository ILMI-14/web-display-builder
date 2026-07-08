import React from 'react';
import { Widget } from '@/types';
import ImageWidget from './ImageWidget';
import VideoWidget from './VideoWidget';
import TextWidget from './TextWidget';

interface WidgetRendererProps {
  widget: Widget;
}

const WidgetRenderer: React.FC<WidgetRendererProps> = ({ widget }) => {
  switch (widget.type) {
    case 'image':
      return <ImageWidget data={widget.data} />;
    case 'video':
      return <VideoWidget data={widget.data} />;
    case 'text':
      return <TextWidget data={widget.data} />;
    case 'gallery':
      return <div className="w-full h-full bg-gray-200 flex items-center justify-center">Gallery Widget</div>;
    case 'carousel':
      return <div className="w-full h-full bg-gray-200 flex items-center justify-center">Carousel Widget</div>;
    case 'shape':
      return <div className="w-full h-full bg-blue-300 rounded"></div>;
    case 'button':
      return (
        <button className="w-full h-full bg-blue-500 text-white font-bold rounded hover:bg-blue-600">
          {widget.data.label || 'Tombol'}
        </button>
      );
    default:
      return <div className="w-full h-full bg-gray-300"></div>;
  }
};

export default WidgetRenderer;
