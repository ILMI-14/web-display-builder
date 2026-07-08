import React from 'react';
import { TextWidgetData } from '@/types';

interface TextPropertiesProps {
  data: TextWidgetData;
  onUpdate: (data: Partial<TextWidgetData>) => void;
}

const TextProperties: React.FC<TextPropertiesProps> = ({ data, onUpdate }) => {
  return (
    <div className="space-y-3">
      <div>
        <label className="block text-xs font-semibold text-gray-600 mb-1">Konten</label>
        <textarea
          value={data.content || ''}
          onChange={(e) => onUpdate({ content: e.target.value })}
          placeholder="Masukkan teks..."
          className="w-full px-2 py-1 border border-gray-200 rounded text-sm focus:outline-none focus:border-blue-500"
          rows={3}
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-gray-600 mb-1">Ukuran Font: {data.fontSize || 16}px</label>
        <input
          type="range"
          min="8"
          max="48"
          value={data.fontSize || 16}
          onChange={(e) => onUpdate({ fontSize: parseInt(e.target.value) })}
          className="w-full"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-gray-600 mb-1">Font Weight</label>
        <select
          value={data.fontWeight || 'normal'}
          onChange={(e) => onUpdate({ fontWeight: e.target.value as any })}
          className="w-full px-2 py-1 border border-gray-200 rounded text-sm focus:outline-none focus:border-blue-500"
        >
          <option value="lighter">Light</option>
          <option value="normal">Normal</option>
          <option value="bold">Bold</option>
        </select>
      </div>

      <div>
        <label className="block text-xs font-semibold text-gray-600 mb-1">Text Align</label>
        <select
          value={data.textAlign || 'left'}
          onChange={(e) => onUpdate({ textAlign: e.target.value as any })}
          className="w-full px-2 py-1 border border-gray-200 rounded text-sm focus:outline-none focus:border-blue-500"
        >
          <option value="left">Kiri</option>
          <option value="center">Tengah</option>
          <option value="right">Kanan</option>
        </select>
      </div>

      <div>
        <label className="block text-xs font-semibold text-gray-600 mb-1">Warna Teks</label>
        <input
          type="color"
          value={data.color || '#000000'}
          onChange={(e) => onUpdate({ color: e.target.value })}
          className="w-full h-10 rounded cursor-pointer"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-gray-600 mb-1">Warna Background</label>
        <input
          type="color"
          value={data.backgroundColor || '#ffffff'}
          onChange={(e) => onUpdate({ backgroundColor: e.target.value })}
          className="w-full h-10 rounded cursor-pointer"
        />
      </div>
    </div>
  );
};

export default TextProperties;
