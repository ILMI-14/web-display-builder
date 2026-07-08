import React from 'react';
import { ImageWidgetData } from '@/types';
import { useMediaUpload } from '@/hooks';

interface ImagePropertiesProps {
  data: ImageWidgetData;
  onUpdate: (data: Partial<ImageWidgetData>) => void;
}

const ImageProperties: React.FC<ImagePropertiesProps> = ({ data, onUpdate }) => {
  const { uploadFile } = useMediaUpload();

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const result = await uploadFile(file);
      if (result) {
        onUpdate({ src: result.url });
      }
    }
  };

  const handleUrlInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    onUpdate({ src: e.target.value });
  };

  return (
    <div className="space-y-3">
      <div>
        <label className="block text-xs font-semibold text-gray-600 mb-2">Upload Foto</label>
        <input
          type="file"
          accept="image/*"
          onChange={handleFileUpload}
          className="w-full text-sm"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-gray-600 mb-1">Atau URL Gambar</label>
        <input
          type="text"
          value={data.src || ''}
          onChange={handleUrlInput}
          placeholder="https://example.com/image.jpg"
          className="w-full px-2 py-1 border border-gray-200 rounded text-sm focus:outline-none focus:border-blue-500"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-gray-600 mb-1">Object Fit</label>
        <select
          value={data.objectFit || 'cover'}
          onChange={(e) => onUpdate({ objectFit: e.target.value as any })}
          className="w-full px-2 py-1 border border-gray-200 rounded text-sm focus:outline-none focus:border-blue-500"
        >
          <option value="cover">Cover</option>
          <option value="contain">Contain</option>
          <option value="fill">Fill</option>
        </select>
      </div>

      <div>
        <label className="block text-xs font-semibold text-gray-600 mb-1">Border Radius: {data.borderRadius || 0}px</label>
        <input
          type="range"
          min="0"
          max="50"
          value={data.borderRadius || 0}
          onChange={(e) => onUpdate({ borderRadius: parseInt(e.target.value) })}
          className="w-full"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-gray-600 mb-1">Brightness: {data.brightness || 100}%</label>
        <input
          type="range"
          min="50"
          max="150"
          value={data.brightness || 100}
          onChange={(e) => onUpdate({ brightness: parseInt(e.target.value) })}
          className="w-full"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-gray-600 mb-1">Contrast: {data.contrast || 100}%</label>
        <input
          type="range"
          min="50"
          max="150"
          value={data.contrast || 100}
          onChange={(e) => onUpdate({ contrast: parseInt(e.target.value) })}
          className="w-full"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-gray-600 mb-1">Saturation: {data.saturation || 100}%</label>
        <input
          type="range"
          min="0"
          max="200"
          value={data.saturation || 100}
          onChange={(e) => onUpdate({ saturation: parseInt(e.target.value) })}
          className="w-full"
        />
      </div>
    </div>
  );
};

export default ImageProperties;
