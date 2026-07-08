import React from 'react';
import { ImageWidgetData } from '@/types';

interface ImageWidgetProps {
  data: ImageWidgetData;
}

const ImageWidget: React.FC<ImageWidgetProps> = ({ data }) => {
  if (!data.src) {
    return (
      <div className="w-full h-full bg-gray-200 flex items-center justify-center rounded">
        <p className="text-gray-500 text-sm">Pilih Foto</p>
      </div>
    );
  }

  return (
    <img
      src={data.src}
      alt={data.alt || 'Widget Foto'}
      className="w-full h-full object-cover rounded"
      style={{
        objectFit: data.objectFit || 'cover',
        borderRadius: data.borderRadius || 0,
        filter: `brightness(${data.brightness || 100}%) contrast(${data.contrast || 100}%) saturate(${data.saturation || 100}%)`,
      }}
    />
  );
};

export default ImageWidget;
